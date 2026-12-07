package com.vetabyte.ui;

import com.vetabyte.dao.AuthDAO;
import javax.swing.*;
import javax.swing.border.EmptyBorder;
import java.awt.*;
import java.util.Arrays;

/** Ventana principal: navegación superior, barra de contexto y área de módulos. */
public class MainFrame extends JFrame {
    private final AuthDAO.User user;
    private final JPanel content=new JPanel(new CardLayout());
    private final JLabel pageTitle=Theme.label("Panel",18,true,Theme.INK);
    private final java.util.Map<String,JButton> navButtons=new java.util.LinkedHashMap<>();
    public MainFrame(AuthDAO.User user){
        this.user=user; setTitle("VetaByte · Gestión veterinaria"); setDefaultCloseOperation(EXIT_ON_CLOSE);
        setSize(1320,850);setMinimumSize(new Dimension(980,680));setLocationRelativeTo(null);getContentPane().setBackground(Theme.CANVAS);
        setLayout(new BorderLayout()); add(buildNavigation(),BorderLayout.NORTH);
        JPanel center=new JPanel(new BorderLayout());center.setBackground(Theme.CANVAS);center.add(buildTopbar(),BorderLayout.NORTH);
        content.setBackground(Theme.CANVAS);center.add(content,BorderLayout.CENTER);add(center,BorderLayout.CENTER);
        addPage("Panel",new DashboardPanel(this::showPage));
        for(ModuleConfig cfg:ModuleConfig.ALL) if(Arrays.asList(cfg.roles().split(",")).contains(user.rol())) addPage(cfg.title(),new CrudPanel(cfg));
        showPage("Panel");
    }
    private JPanel buildNavigation(){
        JPanel nav=new JPanel(new BorderLayout(24,0));nav.setBackground(Color.WHITE);nav.setBorder(new EmptyBorder(13,28,10,28));
        JPanel brand=new JPanel(new FlowLayout(FlowLayout.LEFT,10,0));brand.setBackground(Color.WHITE);
        brand.add(Theme.label("🐾",29,true,Theme.GREEN_700));JPanel words=new JPanel();words.setBackground(Color.WHITE);words.setLayout(new BoxLayout(words,BoxLayout.Y_AXIS));
        words.add(Theme.label("VetaByte",20,true,Theme.INK));words.add(Theme.label("Clínica veterinaria",10,false,Theme.MUTED));brand.add(words);nav.add(brand,BorderLayout.WEST);
        JPanel links=new JPanel(new FlowLayout(FlowLayout.LEFT,4,3));links.setBackground(Color.WHITE);
        addNav(links,"Panel","▦");addNav(links,"Pacientes","♡");addNav(links,"Clientes","♙");addNav(links,"Citas","▣");addNav(links,"Historial clínico","▤");addNav(links,"Tratamientos","✚");addNav(links,"Inventario","▣");addNav(links,"Facturación","＄");addNav(links,"Veterinarios","✚");
        nav.add(links,BorderLayout.CENTER);nav.setBorder(BorderFactory.createCompoundBorder(BorderFactory.createMatteBorder(0,0,1,0,Theme.LINE),new EmptyBorder(12,26,9,26)));return nav;
    }
    private void addNav(JPanel panel,String title,String symbol){
        boolean allowed=title.equals("Panel")||Arrays.stream(ModuleConfig.ALL).anyMatch(c->c.title().equals(title)&&Arrays.asList(c.roles().split(",")).contains(user.rol()));
        if(!allowed)return; JButton b=new JButton(symbol+"  "+title);b.setFont(new Font("SansSerif",Font.BOLD,11));b.setForeground(new Color(0x65,0x73,0x6c));b.setBackground(Color.WHITE);b.setBorder(new EmptyBorder(10,10,10,10));b.setFocusPainted(false);b.setCursor(Cursor.getPredefinedCursor(Cursor.HAND_CURSOR));b.addActionListener(e->showPage(title));navButtons.put(title,b);panel.add(b);
    }
    private JPanel buildTopbar(){
        JPanel bar=new JPanel(new BorderLayout());bar.setBackground(Color.WHITE);bar.setBorder(new EmptyBorder(13,30,13,30));
        JPanel left=new JPanel();left.setBackground(Color.WHITE);left.setLayout(new BoxLayout(left,BoxLayout.Y_AXIS));left.add(Theme.label("VETABYTE / CLÍNICA",9,true,new Color(0x8a,0x9a,0x91)));left.add(pageTitle);bar.add(left,BorderLayout.WEST);
        JPanel right=new JPanel(new FlowLayout(FlowLayout.RIGHT,10,0));right.setBackground(Color.WHITE);
        JLabel who=Theme.label(user.nombre()+"  ·  "+user.rol(),11,true,Theme.INK);JLabel pill=Theme.label("Equipo veterinario",10,true,Theme.GREEN_700);pill.setOpaque(true);pill.setBackground(Theme.GREEN_100);pill.setBorder(new EmptyBorder(7,11,7,11));
        JButton logout=new JButton("Cerrar sesión ↗");Theme.styleButton(logout,false);logout.addActionListener(e->{new LoginFrame().setVisible(true);dispose();});right.add(who);right.add(pill);right.add(logout);bar.add(right,BorderLayout.EAST);
        return bar;
    }
    private void addPage(String name,JPanel panel){content.add(panel,name);}
    public void showPage(String name){((CardLayout)content.getLayout()).show(content,name);pageTitle.setText(name);for(var entry:navButtons.entrySet()){boolean active=entry.getKey().equals(name);entry.getValue().setBackground(active?Theme.GREEN_100:Color.WHITE);entry.getValue().setForeground(active?Theme.GREEN_900:new Color(0x65,0x73,0x6c));}}
}
