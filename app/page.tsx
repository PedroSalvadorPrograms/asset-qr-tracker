import QRCode from "qrcode";

import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { fallbackAssets, type Asset } from "@/lib/demo-data";
import { getSupabaseClient } from "@/lib/supabase";

type AssetWithQr = Asset & {
  qrDataUrl: string;
};

async function loadAssets(): Promise<Asset[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return fallbackAssets;
  }

  const { data, error } = await supabase
    .from("assets")
    .select("id, asset_tag, model, serial_number, site_name, status, next_maintenance_at, owner")
    .order("next_maintenance_at", { ascending: true })
    .limit(6);

  if (error || !data || data.length === 0) {
    return fallbackAssets;
  }

  return data.map((asset) => ({
    id: asset.id,
    assetTag: asset.asset_tag,
    model: asset.model,
    serialNumber: asset.serial_number,
    siteName: asset.site_name,
    status: asset.status,
    nextMaintenanceAt: asset.next_maintenance_at,
    owner: asset.owner,
  })) as Asset[];
}

async function attachQr(assets: Asset[]): Promise<AssetWithQr[]> {
  return Promise.all(
    assets.map(async (asset) => ({
      ...asset,
      qrDataUrl: await QRCode.toDataURL(
        JSON.stringify({
          tag: asset.assetTag,
          model: asset.model,
          serial: asset.serialNumber,
          site: asset.siteName,
        }),
        { margin: 1, width: 180 },
      ),
    })),
  );
}

function getStatusClass(status: Asset["status"]) {
  if (status === "online") return "badge badge-ok";
  if (status === "maintenance") return "badge badge-warning";
  return "badge badge-danger";
}

export default async function Page() {
  const assets = await loadAssets();
  const assetsWithQr = await attachQr(assets);
  const online = assets.filter((asset) => asset.status === "online").length;
  const maintenance = assets.filter((asset) => asset.status === "maintenance").length;
  const offline = assets.filter((asset) => asset.status === "offline").length;

  return (
    <AppShell
      project="Inventario QR"
      title="Ativos rastreaveis sem interface pesada"
      subtitle="Visual administrativo simples para organizar equipamentos, etiquetas e manutencao."
      badge="MVP para controle de ativos"
      navigation={[
        { label: "Ativos", hint: "Status e localizacao" },
        { label: "Etiquetas", hint: "QR para impressao" },
        { label: "Manutencao", hint: "Vencimentos proximos" },
      ]}
    >
      <section className="metrics">
        <MetricCard label="Online" value={String(online)} helper="Ativos funcionando" tone="success" />
        <MetricCard label="Manutencao" value={String(maintenance)} helper="Janela preventiva aberta" tone="warning" />
        <MetricCard label="Offline" value={String(offline)} helper="Exige acao imediata" tone="danger" />
        <MetricCard label="Etiquetas" value={String(assets.length)} helper="QR prontos para impressao" />
      </section>

      <section className="grid grid-2">
        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Inventario tecnico</p>
              <h2>Ativos acompanhados</h2>
            </div>
          </div>
          <div className="stack compact">
            {assetsWithQr.map((asset) => (
              <div className="asset-card" key={asset.id}>
                <img src={asset.qrDataUrl} alt={"QR do ativo " + asset.assetTag} className="qr-image" />
                <div>
                  <div className="row-between">
                    <strong>{asset.assetTag}</strong>
                    <span className={getStatusClass(asset.status)}>{asset.status}</span>
                  </div>
                  <p>{asset.model}</p>
                  <p className="muted">{asset.siteName}</p>
                  <p className="muted">Serial: {asset.serialNumber}</p>
                  <p className="muted">Proxima manutencao: {asset.nextMaintenanceAt}</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Uso pratico</p>
              <h2>Como vender esse projeto no GitHub</h2>
            </div>
          </div>
          <ul className="list">
            <li>
              <strong>Etiquetagem rapida</strong>
              <span>O tecnico imprime o QR e identifica o ativo sem depender de planilha solta.</span>
            </li>
            <li>
              <strong>Localizacao clara</strong>
              <span>Fica facil saber onde o equipamento esta instalado e quem cuida dele.</span>
            </li>
            <li>
              <strong>Janela de manutencao</strong>
              <span>Ajuda a priorizar nobreaks, cameras e switches que precisam de revisao.</span>
            </li>
          </ul>
        </article>
      </section>
    </AppShell>
  );
}
