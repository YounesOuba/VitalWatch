import { useState, useEffect } from "react";
import { gapi } from "gapi-script";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Watch, Plus, Trash2, RefreshCw } from "lucide-react";
import { useSearch } from "@/context/SearchContext";
import { Highlight } from "@/components/ui/Highlight";

const initialDevices = [
  // { id: 1, name: "Apple Watch Series 8", type: "Apple Watch", status: "online", lastSync: "2025-09-05 10:30" },
  // { id: 2, name: "Fitbit Charge 5", type: "Fitbit", status: "offline", lastSync: "2025-09-04 22:10" }
  // // empty initial array
  // { id: "", name: "", type: "", status: "", lastSync: "" }
];

export default function Device() {
  const { searchTerm } = useSearch();

  const [devices, setDevices] = useState(initialDevices);
  const [showModal, setShowModal] = useState(false);
  const [newDevice, setNewDevice] = useState({ name: "", type: "" });
  // Device history state
  const [deviceHistory, setDeviceHistory] = useState<{ name: string; type: string; date: string }[]>([]);

  // Google Fit API setup
  const [clientId, setClientId] = useState("");
  const SCOPES = "https://www.googleapis.com/auth/fitness.heart_rate.read";

  useEffect(() => {
    if (!clientId) return;
    function start() {
      gapi.client.init({
        clientId: clientId,
        scope: SCOPES,
      });
    }
    gapi.load("client:auth2", start);
  }, [clientId]);

  const handleGoogleFitAuth = () => {
    if (!clientId) {
      alert("Veuillez entrer le Client ID Google Fit.");
      return;
    }
    gapi.auth2.getAuthInstance().signIn().then(() => {
      fetchHeartRate();
    });
  };

  const fetchHeartRate = async () => {
    const now = Date.now();
    const oneHourAgo = now - 60 * 60 * 1000;
    const response = await gapi.client.request({
      path: "https://www.googleapis.com/fitness/v1/users/me/dataset:aggregate",
      method: "POST",
      body: {
        aggregateBy: [{
          dataTypeName: "com.google.heart_rate.bpm"
        }],
        bucketByTime: { durationMillis: 3600000 },
        startTimeMillis: oneHourAgo,
        endTimeMillis: now
      }
    });
    const heartRate = response.result.bucket[0]?.dataset[0]?.point[0]?.value[0]?.fpVal;
    alert(`Heart Rate: ${heartRate || "No data"}`);
    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
    setDevices([
      ...devices,
      {
        id: Date.now(),
        name: "Google Fit Heart Rate",
        type: "Google Fit",
        status: "online",
        lastSync: nowStr
      }
    ]);
    setDeviceHistory([
      ...deviceHistory,
      { name: "Google Fit Heart Rate", type: "Google Fit", date: nowStr }
    ]);
  };

  // Web Bluetooth API connection handler
  const handleBluetoothConnect = async () => {
    try {
      // Ask user to select a Bluetooth device (ex: heart rate monitor)
      const device = await (navigator as any).bluetooth.requestDevice({
        filters: [{ services: ['heart_rate'] }]
      });

      const server = await device.gatt?.connect();
      const service = await server?.getPrimaryService('heart_rate');
      const characteristic = await service?.getCharacteristic('heart_rate_measurement');

      characteristic?.addEventListener('characteristicvaluechanged', (event) => {
        const value = (event.target as any).value;
        const heartRate = value?.getUint8(1);
        console.log("❤️ Heart Rate:", heartRate);
        alert(`Mesure actuelle: ${heartRate} bpm`);
      });

      await characteristic?.startNotifications();

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      setDevices([
        ...devices,
        {
          id: Date.now(),
          name: device.name || "Appareil Bluetooth",
          type: "Bluetooth",
          status: "online",
          lastSync: nowStr
        }
      ]);
      setDeviceHistory([
        ...deviceHistory,
        { name: device.name || "Appareil Bluetooth", type: "Bluetooth", date: nowStr }
      ]);
    } catch (error) {
      console.error("❌ Erreur de connexion Bluetooth:", error);
      alert("Impossible de se connecter à l'appareil.");
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDevice.name && newDevice.type) {
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      setDevices([
        ...devices,
        {
          id: Date.now(),
          name: newDevice.name,
          type: newDevice.type,
          status: "online",
          lastSync: nowStr
        }
      ]);
      setDeviceHistory([
        ...deviceHistory,
        { name: newDevice.name, type: newDevice.type, date: nowStr }
      ]);
      setNewDevice({ name: "", type: "" });
      setShowModal(false);
    }
  };

  const handleRemove = (id: number) => {
    setDevices(devices.filter((d) => d.id !== id));
  };

  const handleRefresh = (id: number) => {
    setDevices(devices.map((d) =>
      d.id === id ? { ...d, status: "online", lastSync: new Date().toISOString().slice(0, 16).replace("T", " ") } : d
    ));
  };

  return (
    <section className="w-full mx-auto bg-card rounded-lg shadow-card p-8">
      <h2 className="text-3xl font-bold mb-6 text-primary flex items-center gap-2">
        <Watch className="h-6 w-6" /> <Highlight text="Gestion des appareils" search={searchTerm} />
      </h2>
      <div className="mb-8 flex flex-col gap-4">
        <div className="flex gap-4 items-center">
          <Button className="bg-primary text-white font-semibold flex items-center gap-2" onClick={() => setShowModal(true)}>
            <Plus className="h-4 w-4" /> Connecter à l'app sur le téléphone
          </Button>
          <Button className="bg-blue-600 text-white font-semibold flex items-center gap-2" onClick={handleBluetoothConnect}>
            <Watch className="h-4 w-4" /> Connecter via Bluetooth
          </Button>
        </div>
        <div className="flex gap-2 items-center">
          <Input
            type="text"
            placeholder="Google Fit Client ID"
            value={clientId}
            onChange={e => setClientId(e.target.value)}
            className="max-w-xs"
          />
          <Button className="bg-green-600 text-white font-semibold flex items-center gap-2" onClick={handleGoogleFitAuth}>
            <Watch className="h-4 w-4" /> Connecter à Google Fit
          </Button>
          <span className="relative group">
            <button
              type="button"
              className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-600 focus:outline-none"
              tabIndex={0}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#e5e7eb"/><text x="12" y="16" textAnchor="middle" fontSize="16" fill="#374151" fontFamily="Arial" fontWeight="bold">?</text></svg>
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-[600px] bg-white border border-gray-300 rounded shadow-lg p-3 text-sm text-gray-700 z-10 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto transition-opacity">
              <strong>Liste de vérification pour la configuration de Google Fit</strong><br/>
              <ul className="list-disc pl-4 mb-2">
                <li>L’API Fitness est activée pour votre projet.</li>
                <li>L’écran de consentement OAuth est publié ou votre adresse e-mail est ajoutée comme utilisateur de test.</li>
                <li>L’ID Client OAuth 2.0 est pour une <b>application Web</b>.</li>
                <li>Les « Origines JavaScript autorisées » et les « URI de redirection autorisés » correspondent à l’URL de votre application (par ex. <span className="font-mono">http://localhost:8080</span>).</li>
              </ul>
              <strong>Code de l’application</strong><br/>
              <ul className="list-disc pl-4 mb-2">
                <li>L’ID Client que vous saisissez correspond à celui de la Google Cloud Console.</li>
                <li>Vous utilisez les bons scopes : <span className="font-mono">https://www.googleapis.com/auth/fitness.heart_rate.read</span>.</li>
                <li>Vous vous connectez et obtenez l’autorisation de l’utilisateur.</li>
              </ul>
              <strong>Expérience utilisateur</strong><br/>
              <ul className="list-disc pl-4">
                <li>Quand vous cliquez sur <b>Connecter à Google Fit</b>, une fenêtre de connexion Google devrait apparaître.</li>
                <li>Après la connexion, vous devriez voir une alerte avec votre fréquence cardiaque (si disponible dans Google Fit).</li>
              </ul>
              <hr className="my-2" />
              <strong>Où trouver votre ID Client Google Fit ?</strong><br/>
              1. Rendez-vous sur <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Google Cloud Console</a>.<br/>
              2. Créez des identifiants OAuth 2.0 pour une application Web.<br/>
              3. Copiez l’<span className="font-mono bg-gray-100 px-1 rounded">ID Client</span> et collez-le ici.<br/>
              <span className="block mt-2 text-xs text-gray-500">Vous devez activer l’API Fitness pour votre projet.</span>
            </div>
          </span>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
            <h3 className="text-xl font-bold mb-4 text-primary">Connecter une montre intelligente</h3>
            <form className="flex flex-col gap-4" onSubmit={handleAdd}>
              <Input
                type="text"
                placeholder="Nom de la montre (ex: Apple Watch Series 8)"
                value={newDevice.name}
                onChange={(e) => setNewDevice({ ...newDevice, name: e.target.value })}
                required
              />
              <Input
                type="text"
                placeholder="Type (Apple Watch, Fitbit...)"
                value={newDevice.type}
                onChange={(e) => setNewDevice({ ...newDevice, type: e.target.value })}
                required
              />
              <div className="flex gap-2 mt-2">
                <Button type="submit" className="bg-primary text-white font-semibold flex-1">Connecter</Button>
                <Button type="button" variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Annuler</Button>
              </div>
            </form>
          </div>
        </div>
      )}
      <div className="overflow-x-auto">
        {devices.length === 0 ? (
          <div className="text-center text-muted-foreground py-8 text-lg"><Highlight text="Pas d’appareil connecté" search={searchTerm} /></div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-blue-50">
                <th className="py-2 px-4"><Highlight text="Nom" search={searchTerm} /></th>
                <th className="py-2 px-4"><Highlight text="Type" search={searchTerm} /></th>
                <th className="py-2 px-4"><Highlight text="Statut" search={searchTerm} /></th>
                <th className="py-2 px-4"><Highlight text="Dernière synchronisation" search={searchTerm} /></th>
                <th className="py-2 px-4"><Highlight text="Actions" search={searchTerm} /></th>
              </tr>
            </thead>
            <tbody>
              {devices.map((device) => (
                <tr key={device.id} className="border-b">
                  <td className="py-2 px-4 font-medium"><Highlight text={device.name} search={searchTerm} /></td>
                  <td className="py-2 px-4"><Highlight text={device.type} search={searchTerm} /></td>
                  <td className={`py-2 px-4 font-semibold ${device.status === "online" ? "text-green-600" : "text-red-500"}`}>
                    <Highlight text={device.status} search={searchTerm} />
                  </td>
                  <td className="py-2 px-4"><Highlight text={device.lastSync} search={searchTerm} /></td>
                  <td className="py-2 px-4 flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleRefresh(device.id)} title="Rafraîchir le statut">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleRemove(device.id)} title="Supprimer">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="overflow-x-auto mt-8">
  <h3 className="text-xl font-bold mb-4 text-primary"><Highlight text="Historique des connexions" search={searchTerm} /></h3>
        {deviceHistory.length === 0 ? (
          <div className="text-center text-muted-foreground py-4 text-base"><Highlight text="Pas d’historique d’appareil" search={searchTerm} /></div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="py-2 px-4"><Highlight text="Nom" search={searchTerm} /></th>
                <th className="py-2 px-4"><Highlight text="Type" search={searchTerm} /></th>
                <th className="py-2 px-4"><Highlight text="Date de connexion" search={searchTerm} /></th>
              </tr>
            </thead>
            <tbody>
              {deviceHistory.map((item, idx) => (
                <tr key={idx} className="border-b">
                  <td className="py-2 px-4"><Highlight text={item.name} search={searchTerm} /></td>
                  <td className="py-2 px-4"><Highlight text={item.type} search={searchTerm} /></td>
                  <td className="py-2 px-4"><Highlight text={item.date} search={searchTerm} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}















