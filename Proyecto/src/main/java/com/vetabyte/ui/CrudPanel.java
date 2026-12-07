package com.vetabyte.ui;

import com.vetabyte.dao.CrudDAO;
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
import java.sql.SQLException;
import java.util.*;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;

public class CrudPanel extends JPanel {
    private final ModuleConfig config;
    private final CrudDAO dao = new CrudDAO();
    private final DefaultTableModel model;
    private final JTable table;

    public CrudPanel(ModuleConfig config) {
        this.config=config;
        setLayout(new BorderLayout(10,10));
        setBorder(BorderFactory.createEmptyBorder(24,28,28,28));
        setBackground(Theme.CANVAS);

        JPanel heading=new JPanel(); heading.setOpaque(false); heading.setLayout(new BoxLayout(heading,BoxLayout.Y_AXIS));
        heading.add(Theme.label("GESTIÓN VETERINARIA",9,true,new Color(0x8a,0x9a,0x91)));
        heading.add(Theme.label(config.title(),22,true,Theme.INK)); heading.setBorder(BorderFactory.createEmptyBorder(0,0,16,0));
        add(heading,BorderLayout.NORTH);

        String[] headers=new String[config.columns().length+1];
        headers[0]="ID";
        System.arraycopy(config.labels(),0,headers,1,config.labels().length);
        model=new DefaultTableModel(headers,0){ public boolean isCellEditable(int r,int c){return false;} };
        table=new JTable(model);
        table.setRowHeight(34);
        table.setFont(Theme.BODY); table.setForeground(new Color(0x53,0x61,0x59)); table.setGridColor(Theme.LINE); table.setSelectionBackground(Theme.GREEN_100); table.setSelectionForeground(Theme.GREEN_900);
        table.getTableHeader().setFont(new Font("SansSerif",Font.BOLD,10)); table.getTableHeader().setForeground(Theme.MUTED); table.getTableHeader().setBackground(new Color(0xf8,0xfa,0xf8)); table.getTableHeader().setPreferredSize(new Dimension(0,38));
        table.setSelectionMode(ListSelectionModel.SINGLE_SELECTION);
        table.getTableHeader().setReorderingAllowed(false);
        JScrollPane tableScroll=new JScrollPane(table); tableScroll.setBorder(BorderFactory.createLineBorder(Theme.LINE)); tableScroll.getViewport().setBackground(Color.WHITE); add(tableScroll,BorderLayout.CENTER);

        JPanel buttons=new JPanel(new FlowLayout(FlowLayout.LEFT,8,12));
        buttons.setOpaque(false);
        JButton add=new JButton("＋  Registrar");
        JButton edit=new JButton("Editar");
        JButton delete=new JButton("Eliminar");
        JButton refresh=new JButton("Actualizar");
        Theme.styleButton(add,true); Theme.styleButton(edit,false); Theme.styleButton(delete,false); Theme.styleButton(refresh,false);
        for(JButton b:new JButton[]{add,edit,delete,refresh}) buttons.add(b);
        add(buttons,BorderLayout.SOUTH);
        add.addActionListener(e->editRow(false));
        edit.addActionListener(e->editRow(true));
        delete.addActionListener(e->deleteRow());
        refresh.addActionListener(e->load());
        load();
    }

    private void load(){
        try{
            model.setRowCount(0);
            for(Map<String,Object> row:dao.list(config.table(),config.columns())){
                Object[] data=new Object[config.columns().length+1];
                data[0]=row.get("id");
                for(int i=0;i<config.columns().length;i++) data[i+1]=row.get(config.columns()[i]);
                model.addRow(data);
            }
        }catch(SQLException ex){showError(ex);}
    }

    private void editRow(boolean editing){
        int selected=table.getSelectedRow();
        if(editing && selected<0){JOptionPane.showMessageDialog(this,"Seleccione un registro para editar.");return;}
        JTextField[] fields=new JTextField[config.columns().length];
        JPanel form=new JPanel(new GridLayout(fields.length,2,10,10)); form.setBorder(BorderFactory.createEmptyBorder(10,8,10,8));
        for(int i=0;i<fields.length;i++){
            form.add(new JLabel(config.labels()[i]+":"));
            fields[i]=new JTextField(editing?String.valueOf(model.getValueAt(selected,i+1)):"",20); Theme.styleField(fields[i]);
            form.add(fields[i]);
        }
        int result=JOptionPane.showConfirmDialog(this,form,editing?"Editar "+config.title():"Registrar "+config.title(),JOptionPane.OK_CANCEL_OPTION,JOptionPane.PLAIN_MESSAGE);
        if(result!=JOptionPane.OK_OPTION)return;
        Object[] values=new Object[fields.length];
        try{
            for(int i=0;i<fields.length;i++){
                String value=fields[i].getText().trim();
                String column=config.columns()[i];
                if(value.isEmpty()) values[i]=null;
                else if(column.equals("stock")||column.equals("stock_minimo")||column.endsWith("_id")) values[i]=Integer.parseInt(value);
                else if(column.equals("precio")||column.equals("monto")) values[i]=Double.parseDouble(value);
                else values[i]=value;
            }
            validateValues(values);
            if(editing) dao.update(config.table(),config.columns(),values,Integer.parseInt(model.getValueAt(selected,0).toString()));
            else dao.insert(config.table(),config.columns(),values);
            load();
        }catch(NumberFormatException ex){JOptionPane.showMessageDialog(this,"Revise los campos numéricos (IDs, stock y montos).","Dato inválido",JOptionPane.WARNING_MESSAGE);}
        catch(IllegalArgumentException ex){JOptionPane.showMessageDialog(this,ex.getMessage(),"Dato inválido",JOptionPane.WARNING_MESSAGE);}
        catch(SQLException ex){showError(ex);}
    }


    private void validateValues(Object[] values) {
        Set<String> required = switch (config.table()) {
            case "clientes", "pacientes", "veterinarios", "medicamentos" -> Set.of("nombre");
            case "usuarios" -> Set.of("nombre", "usuario", "clave", "rol");
            case "citas" -> Set.of("paciente_id", "veterinario_id", "fecha", "hora");
            case "historial" -> Set.of("paciente_id", "fecha", "diagnostico");
            case "tratamientos" -> Set.of("paciente_id", "descripcion", "dosis", "fecha_inicio");
            case "facturas" -> Set.of("concepto", "monto", "fecha");
            default -> Set.of();
        };
        for (int i=0;i<values.length;i++) {
            String col=config.columns()[i]; Object value=values[i];
            if (required.contains(col) && value==null) throw new IllegalArgumentException("El campo '"+config.labels()[i]+"' es obligatorio.");
            if (value instanceof Integer n && (col.equals("stock") || col.equals("stock_minimo") || col.endsWith("_id")) && n<0)
                throw new IllegalArgumentException("Los valores numéricos no pueden ser negativos.");
            if (value instanceof Double n && (!Double.isFinite(n) || n<0))
                throw new IllegalArgumentException("El monto y el precio deben ser números positivos o cero.");
            if (value instanceof String text && (col.startsWith("fecha") || col.equals("vencimiento"))) {
                try { LocalDate.parse(text); }
                catch (DateTimeParseException ex) { throw new IllegalArgumentException("La fecha debe tener formato AAAA-MM-DD."); }
            }
        }
        if (config.table().equals("medicamentos")) {
            int stock=indexOf("stock"), min=indexOf("stock_minimo");
            if (stock>=0 && min>=0 && values[stock] instanceof Integer a && values[min] instanceof Integer b && b>a)
                throw new IllegalArgumentException("El stock mínimo no debería superar al stock disponible.");
        }
        if (config.table().equals("clientes")) {
            int email=indexOf("correo");
            if(email>=0 && values[email] instanceof String mail && !mail.isBlank() && !mail.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"))
                throw new IllegalArgumentException("Ingrese un correo electrónico válido.");
        }
        if (config.table().equals("tratamientos")) {
            int start=indexOf("fecha_inicio"), end=indexOf("fecha_fin");
            if(start>=0 && end>=0 && values[start] instanceof String a && values[end] instanceof String b && !b.isBlank() && LocalDate.parse(b).isBefore(LocalDate.parse(a)))
                throw new IllegalArgumentException("La fecha de fin no puede ser anterior a la fecha de inicio.");
        }
        if (config.table().equals("citas")) {
            int time=indexOf("hora");
            if(time>=0 && values[time] instanceof String h && !h.matches("^([01]?[0-9]|2[0-3]):[0-5][0-9]$"))
                throw new IllegalArgumentException("La hora debe tener formato HH:MM (24 horas).");
        }
    }
    private int indexOf(String name) {
        for (int i=0;i<config.columns().length;i++) if(config.columns()[i].equals(name)) return i;
        return -1;
    }

    private void deleteRow(){
        int selected=table.getSelectedRow();
        if(selected<0){JOptionPane.showMessageDialog(this,"Seleccione un registro para eliminar.");return;}
        int confirm=JOptionPane.showConfirmDialog(this,"¿Eliminar el registro seleccionado?","Confirmar",JOptionPane.YES_NO_OPTION);
        if(confirm==JOptionPane.YES_OPTION){
            try{dao.delete(config.table(),Integer.parseInt(model.getValueAt(selected,0).toString()));load();}
            catch(SQLException ex){showError(ex);}
        }
    }
    private void showError(Exception ex){
        JOptionPane.showMessageDialog(this,"No se pudo completar la operación.\n"+ex.getMessage(),"Error",JOptionPane.ERROR_MESSAGE);
    }
}
