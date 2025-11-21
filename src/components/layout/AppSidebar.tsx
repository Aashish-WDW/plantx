import { 
  Home, 
  TrendingUp, 
  Sprout, 
  CloudRain, 
  Camera, 
  Beaker, 
  Compass, 
  Droplets,
  BarChart3,
  BookOpen
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Yield Prediction", url: "/yield-prediction", icon: TrendingUp },
  { title: "Crop Recommendation", url: "/crop-recommendation", icon: Sprout },
  { title: "Climate Alerts", url: "/climate-alerts", icon: CloudRain },
  { title: "Disease Detection", url: "/disease-detection", icon: Camera },
  { title: "Fertilizer Guide", url: "/fertilizer-guide", icon: Beaker },
  { title: "Soil Analysis", url: "/soil-analysis", icon: Compass },
  { title: "Irrigation Planner", url: "/irrigation-planner", icon: Droplets },
  { title: "Rainfall Forecast", url: "/rainfall-forecast", icon: BarChart3 },
  { title: "Crops Encyclopedia", url: "/crops-encyclopedia", icon: BookOpen },
];

export function AppSidebar() {
  const { open } = useSidebar();

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarContent className="bg-sidebar">
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            {open && (
              <div>
                <h2 className="text-lg font-bold text-sidebar-foreground">PlantX</h2>
                <p className="text-xs text-sidebar-foreground/60">Smart Farming, Powered by AI</p>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url} 
                      end
                      className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all hover:bg-sidebar-accent"
                      activeClassName="bg-sidebar-primary text-sidebar-primary-foreground font-medium shadow-glow"
                    >
                      <item.icon className="w-5 h-5 flex-shrink-0" />
                      {open && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
