import { RouteConfig } from "./types";
import TunisiaProtectedDashboard from "@/pages/tunisia/TunisiaProtectedDashboard";
import TunisiaInvoiceDashboard from "@/pages/tunisia/TunisiaInvoiceDashboard";
import TunisiaInvoiceFormPage from "@/pages/tunisia/TunisiaInvoiceFormPage";
import TunisiaAirManifest from "@/pages/tunisia/TunisiaAirManifest";
import TunisiaSeaManifest from "@/pages/tunisia/TunisiaSeaManifest";
import TunisiaVesselContainer from "@/pages/tunisia/TunisiaVesselContainer";
import ViewSchedules from "@/pages/schedules/ViewSchedules";
import TunisiaLaGouletteExportDesk from "@/pages/tunisia/TunisiaLaGouletteExportDesk";
import AuthPage from "@/pages/auth/AuthPage";

export const tunisiaRoutes: RouteConfig[] = [
  { path: "/tunisia/roro", element: TunisiaLaGouletteExportDesk, private: true },
  {
    path: "/tunisia",
    element: TunisiaProtectedDashboard,
    private: false
  },
  {
    path: "/tunisia/invoices",
    element: TunisiaInvoiceDashboard,
    private: true
  },
  {
    path: "/tunisia/schedules",
    element: ViewSchedules,
    private: true
  },
  {
    path: "/tunisia/invoice/add",
    element: TunisiaInvoiceFormPage,
    private: true
  },
  {
    path: "/tunisia/invoice/edit/:id",
    element: TunisiaInvoiceFormPage,
    private: true
  },
  {
    path: "/tunisia/manifest/air/:manifestId",
    element: TunisiaAirManifest,
    private: true
  },
  {
    path: "/tunisia/manifest/sea/:manifestId",
    element: TunisiaSeaManifest,
    private: true
  },
  {
    path: "/tunisia/vessel-container",
    element: TunisiaVesselContainer,
    private: true
  },
  {
    path: "/auth",
    element: AuthPage,
    private: false
  }
];
