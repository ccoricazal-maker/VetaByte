package com.vetabyte;

import com.vetabyte.db.Database;
import com.vetabyte.ui.LoginFrame;
import javax.swing.*;

public class Principal {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            try {
                UIManager.setLookAndFeel(UIManager.getSystemLookAndFeelClassName());
                Database.initialize();
                new LoginFrame().setVisible(true);
            } catch (Exception ex) {
                ex.printStackTrace();
                JOptionPane.showMessageDialog(null,
                    "No se pudo iniciar VetaByte: " + ex.getMessage(),
                    "Error de inicio", JOptionPane.ERROR_MESSAGE);
            }
        });
    }
}
