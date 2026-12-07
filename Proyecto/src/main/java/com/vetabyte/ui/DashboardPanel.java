package com.vetabyte.ui;

import com.vetabyte.dao.CrudDAO;
import javax.swing.*;
import javax.swing.border.EmptyBorder;
import java.awt.*;
import java.util.function.Consumer;

public class DashboardPanel extends JPanel {
    public DashboardPanel(Consumer<String> navigate){
        setLayout(new BorderLayout());setBackground(Theme.CANVAS);setBorder(new EmptyBorder(25,30,28,30));
        JPanel body=new JPanel();body.setOpaque(false);body.setLayout(new BoxLayout(body,BoxLayout.Y_AXIS));
        body.add(buildWelcome(navigate));body.add(Box.createVerticalStrut(24));
        JPanel heading=new JPanel(new BorderLayout());heading.setOpaque(false);heading.add(Theme.label("RESUMEN GENERAL",9,true,new Color(0x8a,0x9a,0x91)),BorderLayout.NORTH);heading.add(Theme.label("Tu clínica hoy",21,true,Theme.INK),BorderLayout.CENTER);
        JLabel status=Theme.label("●  Panel actualizado",10,true,new Color(0x43,0x86,0x6b));status.setOpaque(true);status.setBackground(new Color(0xe9,0xf6,0xef));status.setBorder(new EmptyBorder(7,11,7,11));heading.add(status,BorderLayout.EAST);body.add(heading);body.add(Box.createVerticalStrut(14));
        JPanel stats=new JPanel(new GridLayout(1,4,13,13));stats.setOpaque(false);CrudDAO dao=new CrudDAO();
        String[][] data={{"Pacientes","pacientes"},{"Citas registradas","citas"},{"Medicamentos","medicamentos"},{"Facturado","facturas"}};
        Color[] colors={new Color(0xff,0xf2,0xcf),new Color(0xfd,0xea,0xf0),new Color(0xed,0xf0,0xff),new Color(0xe2,0xf8,0xed)};
        for(int i=0;i<data.length;i++){String value="0";try{value=String.valueOf(dao.count(data[i][1]));}catch(Exception ignored){}stats.add(statCard(data[i][0],value,colors[i]));}
        stats.setMaximumSize(new Dimension(Integer.MAX_VALUE,125));body.add(stats);body.add(Box.createVerticalStrut(18));
        JPanel shortcuts=new JPanel(new GridLayout(1,3,13,13));shortcuts.setOpaque(false);
        shortcuts.add(shortcut("♡","Registrar paciente","Añade una mascota",new Color(0xe4,0xf6,0xec),()->navigate.accept("Pacientes")));
        shortcuts.add(shortcut("♙","Nuevo cliente","Registra a su tutor",new Color(0xff,0xf0,0xe6),()->navigate.accept("Clientes")));
        shortcuts.add(shortcut("▣","Agendar cita","Organiza la atención",new Color(0xef,0xed,0xff),()->navigate.accept("Citas")));
        shortcuts.setMaximumSize(new Dimension(Integer.MAX_VALUE,95));body.add(shortcuts);body.add(Box.createVerticalStrut(20));
        JPanel agenda=Theme.panel(Color.WHITE,18);agenda.setLayout(new BorderLayout(0,12));agenda.add(Theme.label("AGENDA",9,true,new Color(0x8a,0x9a,0x91)),BorderLayout.NORTH);agenda.add(Theme.label("Próximas citas",16,true,Theme.INK),BorderLayout.CENTER);agenda.add(Theme.label("Las citas registradas estarán disponibles en el módulo Citas.",11,false,Theme.MUTED),BorderLayout.SOUTH);body.add(agenda);
        JScrollPane scroll=new JScrollPane(body);scroll.setBorder(null);scroll.getViewport().setBackground(Theme.CANVAS);scroll.getVerticalScrollBar().setUnitIncrement(18);add(scroll,BorderLayout.CENTER);
    }
    private JPanel buildWelcome(Consumer<String> navigate){
        JPanel p=new JPanel(new BorderLayout(12,0));p.setBackground(Theme.CYAN);p.setBorder(new EmptyBorder(26,32,26,25));p.setPreferredSize(new Dimension(900,195));
        JPanel copy=new JPanel();copy.setOpaque(false);copy.setLayout(new BoxLayout(copy,BoxLayout.Y_AXIS));copy.add(Theme.label("TU CLÍNICA, EN UN SOLO LUGAR",9,true,new Color(0x31,0x7c,0x78)));copy.add(Box.createVerticalStrut(10));copy.add(Theme.label("GESTIÓN VETERINARIA",10,false,new Color(0x39,0x7a,0x78)));copy.add(Box.createVerticalStrut(4));copy.add(Theme.label("¡Hola, "+firstName()+"!",31,true,new Color(0x10,0x2d,0x2a)));copy.add(Box.createVerticalStrut(5));copy.add(Theme.label("Cuidar mejor empieza con una gestión más sencilla.",12,false,new Color(0x38,0x6b,0x68)));copy.add(Box.createVerticalStrut(12));
        JButton action=new JButton("＋  Agendar una cita");Theme.styleButton(action,false);action.addActionListener(e->navigate.accept("Citas"));action.setAlignmentX(LEFT_ALIGNMENT);copy.add(action);p.add(copy,BorderLayout.CENTER);
        JLabel pets=Theme.label("🐱     🐶",68,false,new Color(0x17,0x4b,0x3e));pets.setHorizontalAlignment(SwingConstants.CENTER);p.add(pets,BorderLayout.EAST);return p;
    }
    private String firstName(){return "equipo";}
    private JPanel statCard(String name,String value,Color bg){JPanel p=new JPanel();p.setBackground(bg);p.setBorder(new EmptyBorder(17,19,15,15));p.setLayout(new BoxLayout(p,BoxLayout.Y_AXIS));p.add(Theme.label(name,11,true,new Color(0x6e,0x77,0x72)));p.add(Box.createVerticalStrut(10));p.add(Theme.label(value,31,true,Theme.INK));return p;}
    private JPanel shortcut(String icon,String title,String subtitle,Color bg,Runnable action){JPanel p=new JPanel(new BorderLayout(12,0));p.setBackground(Color.WHITE);p.setBorder(BorderFactory.createCompoundBorder(new javax.swing.border.LineBorder(Theme.LINE,1,true),new EmptyBorder(13,15,13,13)));JLabel i=Theme.label(icon,20,true,Theme.GREEN_700);i.setOpaque(true);i.setBackground(bg);i.setHorizontalAlignment(SwingConstants.CENTER);i.setPreferredSize(new Dimension(42,42));p.add(i,BorderLayout.WEST);JPanel t=new JPanel();t.setOpaque(false);t.setLayout(new BoxLayout(t,BoxLayout.Y_AXIS));t.add(Theme.label(title,12,true,Theme.INK));t.add(Box.createVerticalStrut(4));t.add(Theme.label(subtitle,10,false,Theme.MUTED));p.add(t,BorderLayout.CENTER);p.setCursor(Cursor.getPredefinedCursor(Cursor.HAND_CURSOR));p.addMouseListener(new java.awt.event.MouseAdapter(){public void mouseClicked(java.awt.event.MouseEvent e){action.run();}});return p;}
}
