package com.vetabyte.ui;

import javax.swing.*;
import javax.swing.border.*;
import java.awt.*;

/** Paleta y componentes compartidos inspirados en la interfaz web original de VetaByte. */
public final class Theme {
    public static final Color GREEN_950 = new Color(0x12,0x3c,0x32);
    public static final Color GREEN_900 = new Color(0x17,0x4b,0x3e);
    public static final Color GREEN_700 = new Color(0x21,0x85,0x68);
    public static final Color GREEN_600 = new Color(0x2a,0x9b,0x78);
    public static final Color GREEN_100 = new Color(0xe5,0xf5,0xee);
    public static final Color INK = new Color(0x18,0x24,0x1f);
    public static final Color MUTED = new Color(0x71,0x80,0x78);
    public static final Color LINE = new Color(0xe8,0xee,0xea);
    public static final Color CANVAS = new Color(0xf5,0xf8,0xf6);
    public static final Color CYAN = new Color(0xc9,0xef,0xf1);
    public static final Font BODY = new Font("SansSerif", Font.PLAIN, 13);
    public static final Font HEAD = new Font("SansSerif", Font.BOLD, 22);
    private Theme() {}
    public static JPanel panel(Color color, int radius) {
        JPanel p = new JPanel(); p.setBackground(color);
        p.setBorder(new CompoundBorder(new LineBorder(LINE,1,true), new EmptyBorder(16,18,16,18)));
        return p;
    }
    public static JLabel label(String text, int size, boolean bold, Color color) {
        JLabel l = new JLabel(text); l.setFont(new Font("SansSerif", bold?Font.BOLD:Font.PLAIN,size)); l.setForeground(color); return l;
    }
    
public static void styleButton(JButton b, boolean primary) {
    b.setFont(new Font("SansSerif", Font.BOLD, 14));
    b.setFocusPainted(false);

    // Colores del botón
    b.setBackground(primary ? GREEN_700 : Color.WHITE);
    b.setForeground(primary ? Color.WHITE : GREEN_700);

    // Asegurar que el fondo sea visible
    b.setOpaque(true);
    b.setContentAreaFilled(true);
    b.setBorderPainted(true);
    b.setEnabled(true);

    // Borde y espacio interno
    b.setBorder(new CompoundBorder(
        new LineBorder(primary ? GREEN_700 : LINE, 1, true),
        new EmptyBorder(10, 17, 10, 17)
    ));

    b.setCursor(Cursor.getPredefinedCursor(Cursor.HAND_CURSOR));
}
    public static void styleField(JComponent c) {
        c.setFont(BODY); c.setForeground(INK); c.setBackground(Color.WHITE);
        c.setBorder(new CompoundBorder(new LineBorder(new Color(0xdf,0xe8,0xe2),1,true),new EmptyBorder(9,11,9,11)));
        if(c instanceof JTextField t) t.setPreferredSize(new Dimension(220,42));
        if(c instanceof JComboBox<?> cb) cb.setPreferredSize(new Dimension(220,42));
    }
}
