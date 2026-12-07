package com.vetabyte.ui;
import com.vetabyte.dao.AuthDAO;
import javax.swing.*;
import javax.swing.border.EmptyBorder;
import java.awt.*;

public class LoginFrame extends JFrame {
    private final AuthDAO auth = new AuthDAO();
    private JPanel formCard;
    private CardLayout formLayout;
    private JTextField username;
    private JPasswordField password;

    public LoginFrame() {
        setTitle("VetaByte · Acceso");
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setSize(1060, 720);
        setMinimumSize(new Dimension(900, 650));
        setLocationRelativeTo(null);
        setContentPane(buildPage());
    }

    private JPanel buildPage() {
        JPanel root = new JPanel(new GridLayout(1, 2));
        root.setBackground(Theme.CANVAS);
        root.add(buildShowcase());
        root.add(buildFormArea());
        return root;
    }

    private JPanel buildShowcase() {
        JPanel p = new JPanel();
        p.setBackground(Theme.CYAN);
        p.setBorder(new EmptyBorder(38, 48, 30, 48));
        p.setLayout(new BoxLayout(p, BoxLayout.Y_AXIS));

        JLabel brand = Theme.label("🐾  VetaByte", 34, true, Theme.GREEN_950);
        brand.setAlignmentX(LEFT_ALIGNMENT);
        p.add(brand);
        p.add(Box.createVerticalStrut(12));

        JTextArea desc = new JTextArea("Una forma más simple y cercana de cuidar a quienes más quieres.");
        desc.setFont(new Font("SansSerif", Font.PLAIN, 17));
        desc.setForeground(new Color(0x3c, 0x70, 0x6b));
        desc.setBackground(Theme.CYAN);
        desc.setLineWrap(true);
        desc.setWrapStyleWord(true);
        desc.setEditable(false);
        desc.setFocusable(false);
        desc.setOpaque(false);
        desc.setBorder(null);
        desc.setAlignmentX(LEFT_ALIGNMENT);
        desc.setMaximumSize(new Dimension(Integer.MAX_VALUE, 65));
        p.add(desc);
        p.add(Box.createVerticalGlue());

        // Un contenedor con alineación central evita que el PNG quede desplazado.
        JPanel illustration = new JPanel(new GridBagLayout());
        illustration.setOpaque(false);
        illustration.setAlignmentX(CENTER_ALIGNMENT);
        illustration.setMaximumSize(new Dimension(Integer.MAX_VALUE, 370));
        illustration.setPreferredSize(new Dimension(390, 370));
        JLabel dog = new JLabel();
        dog.setHorizontalAlignment(SwingConstants.CENTER);
        dog.setVerticalAlignment(SwingConstants.CENTER);
        java.net.URL image = getClass().getResource("/perrito.png");
        if (image != null) {
            ImageIcon icon = new ImageIcon(image);
            Image scaled = icon.getImage().getScaledInstance(330, 330, Image.SCALE_SMOOTH);
            dog.setIcon(new ImageIcon(scaled));
        } else {
            dog.setText("🐶");
            dog.setFont(new Font("SansSerif", Font.PLAIN, 150));
        }
        illustration.add(dog);
        p.add(illustration);
        p.add(Box.createVerticalGlue());

        JSeparator sep = new JSeparator();
        sep.setForeground(new Color(0x9d, 0xc9, 0xc2));
        p.add(sep);
        p.add(Box.createVerticalStrut(16));
        String[] features = {"♡   Pacientes e historial clínico", "▣   Citas por especialidad",
                "✚   Inventario de medicamentos", "＄   Facturación y gestión"};
        for (String f : features) {
            JLabel l = Theme.label(f, 12, false, new Color(0x42, 0x73, 0x6d));
            l.setBorder(new EmptyBorder(5, 0, 5, 0));
            l.setAlignmentX(LEFT_ALIGNMENT);
            p.add(l);
        }
        return p;
    }

    private JPanel buildFormArea() {
        JPanel area = new JPanel(new GridBagLayout());
        area.setBackground(Theme.CANVAS);
        area.setBorder(new EmptyBorder(25, 35, 25, 35));

        formLayout = new CardLayout();
        formCard = new JPanel(formLayout);
        formCard.setBackground(Color.WHITE);
        formCard.setBorder(BorderFactory.createCompoundBorder(
                new javax.swing.border.LineBorder(Theme.LINE, 1, true),
                new EmptyBorder(30, 34, 30, 34)));
        formCard.add(buildLoginForm(), "login");
        formCard.add(buildRegisterForm(), "register");
        // Espacio suficiente para el registro completo, sin recortar campos ni botones.
        formCard.setPreferredSize(new Dimension(470, 570));
        area.add(formCard);
        return area;
    }

    private JPanel buildLoginForm() {
        JPanel p = new JPanel();
        p.setBackground(Color.WHITE);
        p.setLayout(new BoxLayout(p, BoxLayout.Y_AXIS));
        p.add(Theme.label("BIENVENIDO DE NUEVO", 10, true, new Color(0x8a, 0x9a, 0x91)));
        p.add(Box.createVerticalStrut(9));
        p.add(Theme.label("Iniciar sesión", 27, true, Theme.INK));
        p.add(Box.createVerticalStrut(7));
        p.add(Theme.label("Ingresa tus datos para continuar.", 12, false, Theme.MUTED));
        p.add(Box.createVerticalStrut(27));
        p.add(Theme.label("Usuario", 12, true, new Color(0x4f, 0x5e, 0x55)));
        p.add(Box.createVerticalStrut(7));
        username = new JTextField("admin");
        Theme.styleField(username);
        p.add(username);
        p.add(Box.createVerticalStrut(17));
        p.add(Theme.label("Contraseña", 12, true, new Color(0x4f, 0x5e, 0x55)));
        p.add(Box.createVerticalStrut(7));
        password = new JPasswordField();
        Theme.styleField(password);
        p.add(password);
        p.add(Box.createVerticalStrut(23));
        JButton login = new JButton("Ingresar");
        login.setFont(new Font("SansSerif", Font.BOLD, 14));
        login.setBackground(new Color(33, 133, 104));
        login.setForeground(Color.WHITE);
        login.setOpaque(true);
        login.setContentAreaFilled(true);
        login.setBorderPainted(false);
        login.setFocusPainted(false);
        login.setAlignmentX(LEFT_ALIGNMENT);
        login.setMaximumSize(new Dimension(Integer.MAX_VALUE, 46));
        login.setPreferredSize(new Dimension(220, 46));
        login.setCursor(Cursor.getPredefinedCursor(Cursor.HAND_CURSOR));
        login.addActionListener(e -> doLogin());
        password.addActionListener(e -> doLogin());
        p.add(login);
        p.add(Box.createVerticalStrut(20));
        JButton register = new JButton("¿No tienes cuenta?  Regístrate");
        styleLink(register);
        register.addActionListener(e -> showForm("register"));
        p.add(register);
        return p;
    }

    private JPanel buildRegisterForm() {
        JPanel p = new JPanel(new GridBagLayout());
        p.setBackground(Color.WHITE);
        GridBagConstraints g = new GridBagConstraints();
        g.insets = new Insets(5, 6, 7, 6);
        g.fill = GridBagConstraints.HORIZONTAL;
        g.weightx = 1;

        g.gridx = 0; g.gridy = 0; g.gridwidth = 2;
        p.add(Theme.label("CREA TU ACCESO", 10, true, new Color(0x8a, 0x9a, 0x91)), g);
        g.gridy++;
        p.add(Theme.label("Crear cuenta", 25, true, Theme.INK), g);

        JTextField name = new JTextField();
        JTextField user = new JTextField();
        JPasswordField pass = new JPasswordField();
        JPasswordField confirm = new JPasswordField();
        JComboBox<String> role = new JComboBox<>(new String[]{"recepcion", "veterinario"});
        for (JComponent c : new JComponent[]{name, user, pass, confirm, role}) Theme.styleField(c);

        g.gridwidth = 1; g.gridy++; g.gridx = 0;
        p.add(field("Nombre completo", name), g);
        g.gridx = 1;
        p.add(field("Usuario", user), g);
        g.gridy++; g.gridx = 0;
        p.add(field("Contraseña", pass), g);
        g.gridx = 1;
        p.add(field("Repetir contraseña", confirm), g);
        g.gridy++; g.gridx = 0; g.gridwidth = 2;
        p.add(field("Rol", role), g);

        JLabel hint = Theme.label("Usuario: mínimo 4 caracteres. Contraseña: mínimo 8. El rol administrador está reservado.",
                10, false, Theme.MUTED);
        g.gridy++;
        p.add(hint, g);

        JButton create = new JButton("Crear cuenta");
        Theme.styleButton(create, true);
        create.setPreferredSize(new Dimension(200, 44));
        g.gridy++;
        p.add(create, g);
        create.addActionListener(e -> {
            String a = new String(pass.getPassword());
            String b = new String(confirm.getPassword());
            if (!a.equals(b)) {
                JOptionPane.showMessageDialog(this, "Las contraseñas no coinciden.");
                return;
            }
            try {
                auth.register(name.getText().trim(), user.getText().trim(), a,
                        (String) role.getSelectedItem());
                JOptionPane.showMessageDialog(this, "Cuenta creada. Ya puedes iniciar sesión.");
                username.setText(user.getText().trim());
                pass.setText("");
                confirm.setText("");
                showForm("login");
            } catch (Exception ex) {
                JOptionPane.showMessageDialog(this, ex.getMessage(), "No se pudo registrar",
                        JOptionPane.WARNING_MESSAGE);
            }
        });

        JButton back = new JButton("¿Ya tienes cuenta?  Inicia sesión");
        styleLink(back);
        back.addActionListener(e -> showForm("login"));
        g.gridy++;
        p.add(back, g);
        return p;
    }

    private JPanel field(String title, JComponent c) {
        JPanel p = new JPanel(new BorderLayout(0, 5));
        p.setBackground(Color.WHITE);
        p.add(Theme.label(title, 11, true, Theme.MUTED), BorderLayout.NORTH);
        p.add(c, BorderLayout.CENTER);
        return p;
    }

    private void styleLink(JButton button) {
        button.setBorderPainted(false);
        button.setContentAreaFilled(false);
        button.setFocusPainted(false);
        button.setForeground(Theme.GREEN_700);
        button.setCursor(Cursor.getPredefinedCursor(Cursor.HAND_CURSOR));
        button.setHorizontalAlignment(SwingConstants.LEFT);
        button.setAlignmentX(LEFT_ALIGNMENT);
    }

    private void showForm(String name) {
        formLayout.show(formCard, name);
        formCard.revalidate();
        formCard.repaint();
    }

    private void doLogin() {
        try {
            AuthDAO.User u = auth.login(username.getText().trim(), new String(password.getPassword()));
            if (u == null) {
                JOptionPane.showMessageDialog(this, "Usuario o contraseña incorrectos.");
                return;
            }
            new MainFrame(u).setVisible(true);
            dispose();
        } catch (Exception ex) {
            JOptionPane.showMessageDialog(this, ex.getMessage(), "Error", JOptionPane.ERROR_MESSAGE);
        }
    }
}
