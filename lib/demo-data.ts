export type Asset = {
  id: string;
  assetTag: string;
  model: string;
  serialNumber: string;
  siteName: string;
  status: "online" | "maintenance" | "offline";
  nextMaintenanceAt: string;
  owner: string;
};

export const fallbackAssets: Asset[] = [
  {
    id: "AST-88",
    assetTag: "INT-CAM-088",
    model: "Camera VIP 1230",
    serialNumber: "SN-A83912",
    siteName: "Recepcao - Torre Norte",
    status: "online",
    nextMaintenanceAt: "2026-07-12",
    owner: "Equipe CFTV",
  },
  {
    id: "AST-52",
    assetTag: "INT-NBK-052",
    model: "Nobreak XNB 1440",
    serialNumber: "SN-N55120",
    siteName: "Sala de TI",
    status: "maintenance",
    nextMaintenanceAt: "2026-07-03",
    owner: "Infra",
  },
  {
    id: "AST-17",
    assetTag: "INT-SWT-017",
    model: "Switch SG 2400",
    serialNumber: "SN-SG24017",
    siteName: "Rack principal",
    status: "offline",
    nextMaintenanceAt: "2026-07-01",
    owner: "Redes",
  },
];
