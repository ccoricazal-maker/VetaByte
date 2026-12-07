package com.vetabyte.dao;

import com.vetabyte.db.Database;
import java.sql.*;
import java.util.*;

public class CrudDAO {
    public List<Map<String,Object>> list(String table, String[] columns) throws SQLException {
        validate(table, columns);
        String sql="SELECT id,"+String.join(",",columns)+" FROM "+table+" ORDER BY id DESC";
        List<Map<String,Object>> rows=new ArrayList<>();
        try(Connection c=Database.getConnection(); Statement st=c.createStatement(); ResultSet rs=st.executeQuery(sql)){
            while(rs.next()){
                Map<String,Object> row=new LinkedHashMap<>();
                row.put("id",rs.getObject("id"));
                for(String col:columns) row.put(col,rs.getObject(col));
                rows.add(row);
            }
        }
        return rows;
    }

    public void insert(String table, String[] columns, Object[] values) throws SQLException {
        validate(table,columns);
        String marks=String.join(",",Collections.nCopies(columns.length,"?"));
        String sql="INSERT INTO "+table+"("+String.join(",",columns)+") VALUES("+marks+")";
        try(Connection c=Database.getConnection()){
            c.setAutoCommit(false);
            try {
                if (table.equals("tratamientos")) adjustStock(c, null, value(columns, values, "medicamento_id"));
                try(PreparedStatement ps=c.prepareStatement(sql)){ bind(ps,values); ps.executeUpdate(); }
                c.commit();
            } catch(Exception ex){ c.rollback(); if(ex instanceof SQLException se) throw se; throw new SQLException(ex.getMessage(), ex); }
        }
    }

    public void update(String table, String[] columns, Object[] values, int id) throws SQLException {
        validate(table,columns);
        StringJoiner set=new StringJoiner(",");
        for(String col:columns) set.add(col+"=?");
        String sql="UPDATE "+table+" SET "+set+" WHERE id=?";
        try(Connection c=Database.getConnection()){
            c.setAutoCommit(false);
            try {
                if (table.equals("tratamientos")) {
                    Integer oldMedicine = null;
                    try(PreparedStatement q=c.prepareStatement("SELECT medicamento_id FROM tratamientos WHERE id=?")){
                        q.setInt(1,id); try(ResultSet rs=q.executeQuery()){ if(!rs.next()) throw new SQLException("El tratamiento ya no existe."); Object v=rs.getObject(1); if(v!=null) oldMedicine=((Number)v).intValue(); }
                    }
                    Integer newMedicine=value(columns,values,"medicamento_id");
                    if(!Objects.equals(oldMedicine,newMedicine)) { adjustStock(c, oldMedicine, null); adjustStock(c, null, newMedicine); }
                }
                try(PreparedStatement ps=c.prepareStatement(sql)){ bind(ps,values); ps.setInt(values.length+1,id); ps.executeUpdate(); }
                c.commit();
            } catch(Exception ex){ c.rollback(); if(ex instanceof SQLException se) throw se; throw new SQLException(ex.getMessage(), ex); }
        }
    }

    public void delete(String table,int id) throws SQLException {
        if(!table.matches("[a-z_]+")) throw new IllegalArgumentException("Tabla no válida");
        try(Connection c=Database.getConnection()){
            c.setAutoCommit(false);
            try {
                if (table.equals("tratamientos")) {
                    Integer medicine=null;
                    try(PreparedStatement q=c.prepareStatement("SELECT medicamento_id FROM tratamientos WHERE id=?")){
                        q.setInt(1,id); try(ResultSet rs=q.executeQuery()){ if(rs.next() && rs.getObject(1)!=null) medicine=rs.getInt(1); }
                    }
                    adjustStock(c, medicine, null);
                }
                try(PreparedStatement ps=c.prepareStatement("DELETE FROM "+table+" WHERE id=?")){ ps.setInt(1,id); ps.executeUpdate(); }
                c.commit();
            } catch(Exception ex){ c.rollback(); if(ex instanceof SQLException se) throw se; throw new SQLException(ex.getMessage(), ex); }
        }
    }

    public int count(String table) throws SQLException {
        if(!table.matches("[a-z_]+")) throw new IllegalArgumentException("Tabla no válida");
        try(Connection c=Database.getConnection(); Statement st=c.createStatement(); ResultSet rs=st.executeQuery("SELECT COUNT(*) FROM "+table)){
            return rs.next()?rs.getInt(1):0;
        }
    }


    // Cada tratamiento activo consume una unidad del medicamento asociado.
    // Al editar o eliminar el tratamiento, la unidad se restaura de forma transaccional.
    private void adjustStock(Connection c, Integer restoreMedicine, Integer consumeMedicine) throws SQLException {
        if (restoreMedicine != null) {
            try(PreparedStatement ps=c.prepareStatement("UPDATE medicamentos SET stock=stock+1 WHERE id=?")){
                ps.setInt(1,restoreMedicine); if(ps.executeUpdate()!=1) throw new SQLException("No se pudo restaurar el stock del medicamento.");
            }
        }
        if (consumeMedicine != null) {
            try(PreparedStatement ps=c.prepareStatement("UPDATE medicamentos SET stock=stock-1 WHERE id=? AND stock>0")){
                ps.setInt(1,consumeMedicine);
                if(ps.executeUpdate()!=1) throw new SQLException("No hay stock disponible para el medicamento seleccionado.");
            }
        }
    }
    private Integer value(String[] columns, Object[] values, String name) {
        for(int i=0;i<columns.length;i++) if(columns[i].equals(name)) {
            if(values[i]==null || values[i].toString().isBlank()) return null;
            return ((Number)values[i]).intValue();
        }
        return null;
    }

    private void bind(PreparedStatement ps,Object[] values)throws SQLException{
        for(int i=0;i<values.length;i++){
            Object v=values[i];
            if(v==null || (v instanceof String s && s.isBlank())) ps.setNull(i+1,Types.NULL);
            else ps.setObject(i+1,v);
        }
    }
    private void validate(String table,String[] columns){
        if(!table.matches("[a-z_]+")) throw new IllegalArgumentException("Tabla no válida");
        for(String col:columns) if(!col.matches("[a-z_]+")) throw new IllegalArgumentException("Columna no válida");
    }
}
