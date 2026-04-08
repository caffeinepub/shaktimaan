import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import type { Booking, Service, ServiceCategory, Worker } from "../backend.d";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useLanguage } from "../contexts/LanguageContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useBookings,
  useCreateOrUpdateCategory,
  useCreateOrUpdateService,
  useCreateOrUpdateWorker,
  useDeleteBooking,
  useDeleteCategory,
  useDeleteService,
  useDeleteWorker,
  useIsAdmin,
  useServiceCategories,
  useServices,
  useUpdateBooking,
  useWorkers,
} from "../hooks/useQueries";

interface AdminPageProps {
  onPathChange: () => void;
}

export default function AdminPage({ onPathChange }: AdminPageProps) {
  const { t } = useLanguage();
  const { login, identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsAdmin();

  if (!identity) {
    return (
      <div
        className="min-h-screen flex flex-col"
        style={{ backgroundColor: "oklch(0.09 0 0)" }}
      >
        <Header onPathChange={onPathChange} />
        <main
          className="flex-1 flex items-center justify-center p-8"
          data-ocid="admin.panel"
        >
          <div className="text-center">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-3xl mx-auto mb-6"
              style={{ backgroundColor: "oklch(0.16 0 0)" }}
            >
              🔒
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {t.admin.accessDenied}
            </h2>
            <p className="text-gray-400 mb-6">{t.admin.loginToAccess}</p>
            <button
              type="button"
              onClick={login}
              className="btn-yellow"
              data-ocid="admin.primary_button"
            >
              {t.nav.login}
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (checkingAdmin) {
    return (
      <div
        className="min-h-screen flex flex-col"
        style={{ backgroundColor: "oklch(0.09 0 0)" }}
      >
        <Header onPathChange={onPathChange} />
        <main
          className="flex-1 flex items-center justify-center"
          data-ocid="admin.loading_state"
        >
          <Loader2 className="animate-spin text-yellow-400" size={36} />
        </main>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div
        className="min-h-screen flex flex-col"
        style={{ backgroundColor: "oklch(0.09 0 0)" }}
      >
        <Header onPathChange={onPathChange} />
        <main
          className="flex-1 flex items-center justify-center p-8"
          data-ocid="admin.error_state"
        >
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-2">
              {t.admin.accessDenied}
            </h2>
            <p className="text-gray-400">{t.admin.accessDeniedMsg}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return <AdminDashboard onPathChange={onPathChange} />;
}

function AdminDashboard({ onPathChange }: { onPathChange: () => void }) {
  const { t } = useLanguage();

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "oklch(0.09 0 0)" }}
    >
      <Header onPathChange={onPathChange} />
      <main className="flex-1 p-6 md:p-8">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="eyebrow-label mb-1">{t.admin.title}</p>
            <h1 className="font-display font-extrabold text-3xl text-white">
              {t.admin.title}
            </h1>
          </div>

          <Tabs
            defaultValue="bookings"
            className="w-full"
            data-ocid="admin.panel"
          >
            <TabsList
              className="mb-6 rounded-xl p-1 gap-1"
              style={{ backgroundColor: "oklch(0.16 0 0)" }}
            >
              {[
                { value: "bookings", label: t.admin.bookingsTab },
                { value: "workers", label: t.admin.workersTab },
                { value: "services", label: t.admin.servicesTab },
                { value: "categories", label: t.admin.categoriesTab },
              ].map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="text-gray-400 data-[state=active]:text-black rounded-lg font-semibold transition-all"
                  data-ocid="admin.tab"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="bookings">
              <BookingsTab />
            </TabsContent>
            <TabsContent value="workers">
              <WorkersTab />
            </TabsContent>
            <TabsContent value="services">
              <ServicesTab />
            </TabsContent>
            <TabsContent value="categories">
              <CategoriesTab />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function BookingsTab() {
  const { t } = useLanguage();
  const { data: bookings = [], isLoading } = useBookings();
  const updateBooking = useUpdateBooking();
  const deleteBooking = useDeleteBooking();

  if (isLoading) return <TabLoading />;

  return (
    <div data-ocid="admin.table">
      <h2 className="text-xl font-bold text-white mb-4">
        {t.admin.bookingsTab}
      </h2>
      {bookings.length === 0 ? (
        <EmptyState label={t.admin.bookingsTab} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead style={{ backgroundColor: "oklch(0.16 0 0)" }}>
              <tr>
                {[
                  t.admin.customer,
                  t.admin.phone,
                  t.admin.date,
                  t.admin.location,
                  t.admin.status,
                  t.admin.actions,
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking: Booking) => (
                <tr
                  key={booking.id.toString()}
                  className="border-t border-white/5 hover:bg-white/5 transition-colors"
                  data-ocid="admin.row"
                >
                  <td className="px-4 py-3 text-white">
                    {booking.customerName}
                  </td>
                  <td className="px-4 py-3 text-gray-400">{booking.phone}</td>
                  <td className="px-4 py-3 text-gray-400">
                    {booking.scheduledDate}
                  </td>
                  <td className="px-4 py-3 text-gray-400 max-w-xs truncate">
                    {booking.location}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={booking.status}
                      onChange={(e) =>
                        updateBooking.mutate({
                          ...booking,
                          status: e.target.value,
                        })
                      }
                      className="bg-transparent border border-white/20 rounded-lg px-2 py-1 text-xs text-white focus:outline-none"
                      data-ocid="admin.select"
                    >
                      {["pending", "confirmed", "completed", "cancelled"].map(
                        (s) => (
                          <option key={s} value={s} className="bg-gray-900">
                            {s}
                          </option>
                        ),
                      )}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => deleteBooking.mutate(booking.id)}
                      disabled={deleteBooking.isPending}
                      className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
                      data-ocid="admin.delete_button"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function WorkersTab() {
  const { t } = useLanguage();
  const { data: workers = [], isLoading } = useWorkers();
  const createOrUpdateWorker = useCreateOrUpdateWorker();
  const deleteWorker = useDeleteWorker();
  const [editing, setEditing] = useState<Worker | null>(null);
  const [showForm, setShowForm] = useState(false);

  const defaultWorker: Worker = {
    id: BigInt(Date.now()),
    nameEn: "",
    nameHi: "",
    role: "",
    available: true,
    rating: 4.5,
  };
  const [form, setForm] = useState<Worker>(defaultWorker);

  const handleSave = async () => {
    if (!form.nameEn.trim()) return;
    await createOrUpdateWorker.mutateAsync(form);
    setShowForm(false);
    setEditing(null);
    setForm(defaultWorker);
  };

  if (isLoading) return <TabLoading />;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">{t.admin.workersTab}</h2>
        <button
          type="button"
          onClick={() => {
            setForm(defaultWorker);
            setEditing(null);
            setShowForm(true);
          }}
          className="btn-yellow text-sm py-2 flex items-center gap-1.5"
          data-ocid="admin.open_modal_button"
        >
          <Plus size={14} /> {t.admin.addWorker}
        </button>
      </div>

      {showForm && (
        <div
          className="rounded-2xl p-6 mb-6 border border-white/10"
          style={{ backgroundColor: "oklch(0.14 0 0)" }}
          data-ocid="admin.modal"
        >
          <h3 className="text-white font-semibold mb-4">
            {editing ? t.admin.edit : t.admin.addWorker}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div>
              <label
                htmlFor="worker-name-en"
                className="text-xs text-gray-400 mb-1 block"
              >
                {t.admin.nameEn}
              </label>
              <input
                id="worker-name-en"
                type="text"
                value={form.nameEn}
                onChange={(e) =>
                  setForm((p) => ({ ...p, nameEn: e.target.value }))
                }
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <label
                htmlFor="worker-name-hi"
                className="text-xs text-gray-400 mb-1 block"
              >
                {t.admin.nameHi}
              </label>
              <input
                id="worker-name-hi"
                type="text"
                value={form.nameHi}
                onChange={(e) =>
                  setForm((p) => ({ ...p, nameHi: e.target.value }))
                }
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <label
                htmlFor="worker-role"
                className="text-xs text-gray-400 mb-1 block"
              >
                {t.admin.role}
              </label>
              <input
                id="worker-role"
                type="text"
                value={form.role}
                onChange={(e) =>
                  setForm((p) => ({ ...p, role: e.target.value }))
                }
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <label
                htmlFor="worker-rating"
                className="text-xs text-gray-400 mb-1 block"
              >
                {t.admin.rating}
              </label>
              <input
                id="worker-rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={form.rating}
                onChange={(e) =>
                  setForm((p) => ({ ...p, rating: Number(e.target.value) }))
                }
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                data-ocid="admin.input"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) =>
                  setForm((p) => ({ ...p, available: e.target.checked }))
                }
                className="rounded"
                data-ocid="admin.checkbox"
              />
              <span className="text-sm text-gray-300">{t.admin.available}</span>
            </label>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleSave}
              disabled={createOrUpdateWorker.isPending}
              className="btn-yellow text-sm py-2 flex items-center gap-1.5"
              data-ocid="admin.save_button"
            >
              {createOrUpdateWorker.isPending && (
                <Loader2 size={12} className="animate-spin" />
              )}
              {t.admin.save}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="btn-dark text-sm py-2"
              data-ocid="admin.cancel_button"
            >
              {t.admin.cancel}
            </button>
          </div>
        </div>
      )}

      {workers.length === 0 ? (
        <EmptyState label={t.admin.workersTab} />
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          data-ocid="admin.list"
        >
          {workers.map((worker: Worker) => (
            <div
              key={worker.id.toString()}
              className="rounded-2xl p-4 border border-white/10 flex items-start gap-4"
              style={{ backgroundColor: "oklch(0.14 0 0)" }}
              data-ocid="admin.card"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0"
                style={{
                  backgroundColor: "oklch(0.855 0.19 88)",
                  color: "oklch(0.09 0 0)",
                }}
              >
                {worker.nameEn.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm truncate">
                  {worker.nameEn}
                </p>
                <p className="text-gray-400 text-xs">{worker.role}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${worker.available ? "bg-green-500/20 text-green-400" : "bg-gray-500/20 text-gray-400"}`}
                  >
                    {worker.available ? t.admin.available : "Unavailable"}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "oklch(0.855 0.19 88)" }}
                  >
                    ★ {worker.rating}
                  </span>
                </div>
              </div>
              <div className="flex gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setForm(worker);
                    setEditing(worker);
                    setShowForm(true);
                  }}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 transition-colors"
                  data-ocid="admin.edit_button"
                >
                  <Pencil size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => deleteWorker.mutate(worker.id)}
                  className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
                  data-ocid="admin.delete_button"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ServicesTab() {
  const { t } = useLanguage();
  const { data: services = [], isLoading } = useServices();
  useServiceCategories();
  const createOrUpdateService = useCreateOrUpdateService();
  const deleteService = useDeleteService();
  const [showForm, setShowForm] = useState(false);

  const defaultService: Service = {
    id: BigInt(Date.now()),
    categoryId: 0n,
    nameEn: "",
    nameHi: "",
    pathType: "home",
    price: "",
  };
  const [form, setForm] = useState<Service>(defaultService);

  const handleSave = async () => {
    if (!form.nameEn.trim()) return;
    await createOrUpdateService.mutateAsync(form);
    setShowForm(false);
    setForm(defaultService);
  };

  if (isLoading) return <TabLoading />;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">{t.admin.servicesTab}</h2>
        <button
          type="button"
          onClick={() => {
            setForm(defaultService);
            setShowForm(true);
          }}
          className="btn-yellow text-sm py-2 flex items-center gap-1.5"
          data-ocid="admin.open_modal_button"
        >
          <Plus size={14} /> {t.admin.addService}
        </button>
      </div>

      {showForm && (
        <div
          className="rounded-2xl p-6 mb-6 border border-white/10"
          style={{ backgroundColor: "oklch(0.14 0 0)" }}
          data-ocid="admin.modal"
        >
          <h3 className="text-white font-semibold mb-4">
            {t.admin.addService}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div>
              <label
                htmlFor="svc-name-en"
                className="text-xs text-gray-400 mb-1 block"
              >
                {t.admin.nameEn}
              </label>
              <input
                id="svc-name-en"
                type="text"
                value={form.nameEn}
                onChange={(e) =>
                  setForm((p) => ({ ...p, nameEn: e.target.value }))
                }
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <label
                htmlFor="svc-name-hi"
                className="text-xs text-gray-400 mb-1 block"
              >
                {t.admin.nameHi}
              </label>
              <input
                id="svc-name-hi"
                type="text"
                value={form.nameHi}
                onChange={(e) =>
                  setForm((p) => ({ ...p, nameHi: e.target.value }))
                }
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <label
                htmlFor="svc-price"
                className="text-xs text-gray-400 mb-1 block"
              >
                {t.admin.price}
              </label>
              <input
                id="svc-price"
                type="text"
                value={form.price}
                onChange={(e) =>
                  setForm((p) => ({ ...p, price: e.target.value }))
                }
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <label
                htmlFor="svc-path-type"
                className="text-xs text-gray-400 mb-1 block"
              >
                {t.admin.pathType}
              </label>
              <select
                id="svc-path-type"
                value={form.pathType}
                onChange={(e) =>
                  setForm((p) => ({ ...p, pathType: e.target.value }))
                }
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                data-ocid="admin.select"
              >
                <option value="home" className="bg-gray-900">
                  Home
                </option>
                <option value="business" className="bg-gray-900">
                  Business
                </option>
              </select>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleSave}
              disabled={createOrUpdateService.isPending}
              className="btn-yellow text-sm py-2 flex items-center gap-1.5"
              data-ocid="admin.save_button"
            >
              {createOrUpdateService.isPending && (
                <Loader2 size={12} className="animate-spin" />
              )}
              {t.admin.save}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="btn-dark text-sm py-2"
              data-ocid="admin.cancel_button"
            >
              {t.admin.cancel}
            </button>
          </div>
        </div>
      )}

      {services.length === 0 ? (
        <EmptyState label={t.admin.servicesTab} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-sm" data-ocid="admin.table">
            <thead style={{ backgroundColor: "oklch(0.16 0 0)" }}>
              <tr>
                {[
                  t.admin.nameEn,
                  t.admin.nameHi,
                  t.admin.price,
                  t.admin.pathType,
                  t.admin.actions,
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {services.map((service: Service) => (
                <tr
                  key={service.id.toString()}
                  className="border-t border-white/5 hover:bg-white/5"
                  data-ocid="admin.row"
                >
                  <td className="px-4 py-3 text-white">{service.nameEn}</td>
                  <td className="px-4 py-3 text-gray-400">{service.nameHi}</td>
                  <td className="px-4 py-3 text-gray-400">{service.price}</td>
                  <td className="px-4 py-3">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: "oklch(0.855 0.19 88 / 20%)",
                        color: "oklch(0.855 0.19 88)",
                      }}
                    >
                      {service.pathType}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => deleteService.mutate(service.id)}
                      className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400"
                      data-ocid="admin.delete_button"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function CategoriesTab() {
  const { t } = useLanguage();
  const { data: categories = [], isLoading } = useServiceCategories();
  const createOrUpdateCategory = useCreateOrUpdateCategory();
  const deleteCategory = useDeleteCategory();
  const [showForm, setShowForm] = useState(false);

  const defaultCategory: ServiceCategory = {
    id: BigInt(Date.now()),
    nameEn: "",
    nameHi: "",
    pathType: "home",
    icon: "🔧",
  };
  const [form, setForm] = useState<ServiceCategory>(defaultCategory);

  const handleSave = async () => {
    if (!form.nameEn.trim()) return;
    await createOrUpdateCategory.mutateAsync(form);
    setShowForm(false);
    setForm(defaultCategory);
  };

  if (isLoading) return <TabLoading />;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">
          {t.admin.categoriesTab}
        </h2>
        <button
          type="button"
          onClick={() => {
            setForm(defaultCategory);
            setShowForm(true);
          }}
          className="btn-yellow text-sm py-2 flex items-center gap-1.5"
          data-ocid="admin.open_modal_button"
        >
          <Plus size={14} /> {t.admin.addCategory}
        </button>
      </div>

      {showForm && (
        <div
          className="rounded-2xl p-6 mb-6 border border-white/10"
          style={{ backgroundColor: "oklch(0.14 0 0)" }}
          data-ocid="admin.modal"
        >
          <h3 className="text-white font-semibold mb-4">
            {t.admin.addCategory}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div>
              <label
                htmlFor="cat-name-en"
                className="text-xs text-gray-400 mb-1 block"
              >
                {t.admin.nameEn}
              </label>
              <input
                id="cat-name-en"
                type="text"
                value={form.nameEn}
                onChange={(e) =>
                  setForm((p) => ({ ...p, nameEn: e.target.value }))
                }
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <label
                htmlFor="cat-name-hi"
                className="text-xs text-gray-400 mb-1 block"
              >
                {t.admin.nameHi}
              </label>
              <input
                id="cat-name-hi"
                type="text"
                value={form.nameHi}
                onChange={(e) =>
                  setForm((p) => ({ ...p, nameHi: e.target.value }))
                }
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <label
                htmlFor="cat-icon"
                className="text-xs text-gray-400 mb-1 block"
              >
                {t.admin.icon}
              </label>
              <input
                id="cat-icon"
                type="text"
                value={form.icon}
                onChange={(e) =>
                  setForm((p) => ({ ...p, icon: e.target.value }))
                }
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <label
                htmlFor="cat-path-type"
                className="text-xs text-gray-400 mb-1 block"
              >
                {t.admin.pathType}
              </label>
              <select
                id="cat-path-type"
                value={form.pathType}
                onChange={(e) =>
                  setForm((p) => ({ ...p, pathType: e.target.value }))
                }
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none"
                data-ocid="admin.select"
              >
                <option value="home" className="bg-gray-900">
                  Home
                </option>
                <option value="business" className="bg-gray-900">
                  Business
                </option>
              </select>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleSave}
              disabled={createOrUpdateCategory.isPending}
              className="btn-yellow text-sm py-2 flex items-center gap-1.5"
              data-ocid="admin.save_button"
            >
              {createOrUpdateCategory.isPending && (
                <Loader2 size={12} className="animate-spin" />
              )}
              {t.admin.save}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="btn-dark text-sm py-2"
              data-ocid="admin.cancel_button"
            >
              {t.admin.cancel}
            </button>
          </div>
        </div>
      )}

      {categories.length === 0 ? (
        <EmptyState label={t.admin.categoriesTab} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat: ServiceCategory) => (
            <div
              key={cat.id.toString()}
              className="rounded-2xl p-4 border border-white/10 flex items-center gap-4"
              style={{ backgroundColor: "oklch(0.14 0 0)" }}
              data-ocid="admin.card"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
                style={{ backgroundColor: "oklch(0.855 0.19 88)" }}
              >
                {cat.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm truncate">
                  {cat.nameEn}
                </p>
                <p className="text-gray-400 text-xs">{cat.nameHi}</p>
                <span
                  className="text-xs"
                  style={{ color: "oklch(0.855 0.19 88)" }}
                >
                  {cat.pathType}
                </span>
              </div>
              <button
                type="button"
                onClick={() => deleteCategory.mutate(cat.id)}
                className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400 shrink-0"
                data-ocid="admin.delete_button"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TabLoading() {
  return (
    <div className="flex justify-center py-12" data-ocid="admin.loading_state">
      <Loader2
        className="animate-spin"
        size={28}
        style={{ color: "oklch(0.855 0.19 88)" }}
      />
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div
      className="text-center py-12 text-gray-500"
      data-ocid="admin.empty_state"
    >
      <p className="text-lg font-medium mb-1">No {label} yet</p>
      <p className="text-sm">Add your first entry using the button above.</p>
    </div>
  );
}
