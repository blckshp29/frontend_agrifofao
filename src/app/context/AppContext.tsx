import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { apiFetch, BASE_URL } from "../lib/api";

interface Crop {
  id: string;
  cropType: "RICE" | "COCONUT" | "CORN" | "VEGETABLES";
  fieldName: string;
  budget: number;
  size: number;
  createdAt: string;
}

interface Schedule {
  id: string;
  cropId: string;
  fieldName: string;
  soilType: "Clay" | "Loam" | "Sand" | "Paddy";
  seedVariety: string;
  seedClassification: "Certified" | "Registered" | "Hybrid";
  taskType: string;
  startDate: string;
  phases?: FarmPhase[];
}

interface FarmPhase {
  title: string;
  date: string;
  description: string;
  status: "completed" | "today" | "upcoming";
  icon: string;
}

interface Transaction {
  id: string;
  cropId: string;
  type: "income" | "expense" | "budget";
  description?: string;
  amount: number;
  expenseType?: "Labor" | "Fertilizer" | "Others";
  quantity?: number;
  date: string;
}

interface WeatherData {
  temperature: number;
  condition: string;
  feelsLike: number;
  wind: number;
  humidity: number;
  precipitation: number;
  hourly?: any[];
  daily?: any[];
}

type OperationTypeEnum =
  | "land_preparation"
  | "planting"
  | "fertilization"
  | "irrigation"
  | "pest_control"
  | "harvesting";

type TaskStatusEnum = "pending" | "completed" | "cancelled" | "rescheduled";

interface SchedulingServicePayload {
  task_type: OperationTypeEnum;
  task_name: string;
  scheduled_date: string;
  estimated_cost: number;
  field_id: number;
  description?: string;
  requires_dry_weather?: boolean;
  priority?: number;
  status?: TaskStatusEnum;
  actual_cost?: number | null;
  project_id?: number | null;
}

interface User {
  id: string;
  fullName: string;
  username: string;
  email: string;
  mobileNumber: string;
  birthdate: string;
  sex: "male" | "female";
  province: string;
  city: string;
  barangay: string;
  hectares?: number;
  region?: string;
  joinDate: string;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  crops: Crop[];
  addCrop: (crop: Omit<Crop, "id" | "createdAt">) => Promise<void>;
  deleteCrop: (id: string) => Promise<void>;
  schedules: Schedule[];
  addSchedule: (schedule: Omit<Schedule, "id">) => Promise<void>;
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, "id" | "date">) => Promise<void>;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  weatherData: WeatherData | null;
  setWeatherData: (data: WeatherData | null) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [crops, setCrops] = useState<Crop[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);

  const normalizeCrop = (item: any): Crop => ({
    id: String(item.id ?? item._id),
    cropType: item.cropType ?? item.crop_type ?? item.type ?? "RICE",
    fieldName: item.fieldName ?? item.name ?? item.farm_name ?? "Farm",
    budget: Number(
      item.budget ??
        item.initial_budget ??
        item.allocated_budget ??
        item.projected_budget ??
        0
    ),
    size: Number(item.size ?? item.hectares ?? 0),
    createdAt: item.createdAt ?? new Date().toISOString(),
  });

  const normalizeSchedule = (item: any): Schedule => ({
    id: String(item.id ?? item._id),
    cropId: String(item.cropId ?? item.field_id ?? item.farm_id),
    fieldName: item.fieldName ?? item.field_name ?? item.name ?? "Field",
    soilType: item.soilType ?? item.soil_type ?? "Paddy",
    seedVariety: item.seedVariety ?? item.seed_variety ?? "",
    seedClassification: item.seedClassification ?? item.seed_classification ?? "Certified",
    taskType: item.taskType ?? item.task_type ?? "Full Season Farming",
    startDate: item.startDate ?? item.start_date ?? new Date().toISOString().split("T")[0],
    phases: item.phases ?? item.tasks ?? [],
  });

  const normalizeTransaction = (item: any): Transaction => ({
    id: String(item.id ?? item._id),
    cropId: String(item.cropId ?? item.field_id ?? item.farm_id),
    type: item.type ?? item.record_type ?? item.transaction_type,
    description: item.description ?? item.note,
    amount: Number(item.amount ?? item.value ?? 0),
    expenseType: item.expenseType ?? item.expense_type,
    quantity: item.quantity == null ? item.qty == null ? undefined : Number(item.qty) : Number(item.quantity),
    date: item.date ?? item.record_date ?? item.transaction_date ?? new Date().toISOString(),
  });

  const normalizeUser = (item: any): User => ({
    id: String(item.id ?? item._id),
    fullName: item.fullName,
    username: item.username,
    email: item.email,
    mobileNumber: item.mobileNumber,
    birthdate: item.birthdate,
    sex: item.sex,
    province: item.province,
    city: item.city,
    barangay: item.barangay,
    hectares: item.hectares,
    region: item.region,
    joinDate: item.joinDate ?? new Date().toISOString(),
  });

  const formatErrorDetail = (detail: any): string | null => {
    if (!detail) return null;
    if (typeof detail === "string") return detail;
    if (!Array.isArray(detail)) {
      try {
        return JSON.stringify(detail);
      } catch {
        return String(detail);
      }
    }

    return detail
      .map((d: any) => {
        const msg =
          typeof d === "string"
            ? d
            : d?.msg || (d ? JSON.stringify(d) : "Validation error");
        const loc = Array.isArray(d?.loc)
          ? d.loc.filter((segment: any) => segment !== "body").join(".")
          : "";
        return loc ? `${loc}: ${msg}` : msg;
      })
      .join("; ");
  };

  const parseResponse = async <T,>(response: Response): Promise<T> => {
    const raw = await response.text();
    let payload: any = {};
    if (raw) {
      try {
        payload = JSON.parse(raw);
      } catch {
        payload = { message: raw };
      }
    }
    if (!response.ok) {
      const detail = payload?.detail;
      const message =
        payload?.message ||
        formatErrorDetail(detail) ||
        "Request failed";
      throw new Error(message);
    }
    return (payload?.data ?? payload) as T;
  };

  const buildFinancialCreatePayload = (
    transaction: Omit<Transaction, "id" | "date">
  ) => {
    const numericFieldId = Number(transaction.cropId);
    const today = new Date().toISOString().split("T")[0];
    const resolvedCategory =
      transaction.expenseType ??
      (transaction.type === "income"
        ? "Income"
        : transaction.type === "budget"
        ? "Budget"
        : "Others");
    const resolvedDescription =
      transaction.description ??
      (transaction.type === "budget" ? "Budget update" : "");

    const payload: Record<string, any> = {
      field_id: Number.isFinite(numericFieldId) ? numericFieldId : transaction.cropId,
      farm_id: Number.isFinite(numericFieldId) ? numericFieldId : transaction.cropId,
      crop_id: transaction.cropId,
      type: transaction.type,
      transaction_type: transaction.type,
      record_type: transaction.type,
      category: resolvedCategory,
      expense_category: resolvedCategory,
      record_category: resolvedCategory,
      description: resolvedDescription,
      amount: Number(transaction.amount),
      date: today,
      transaction_date: today,
      record_date: today,
    };

    if (transaction.expenseType != null) {
      payload.expenseType = transaction.expenseType;
      payload.expense_type = transaction.expenseType;
    }
    if (transaction.quantity != null && Number.isFinite(Number(transaction.quantity))) {
      payload.quantity = Number(transaction.quantity);
      payload.qty = Number(transaction.quantity);
    }

    return payload;
  };

  const buildFinancialUpdatePayload = (updates: Partial<Transaction>) => {
    const today = new Date().toISOString().split("T")[0];
    const resolvedCategory =
      updates.expenseType ??
      (updates.type === "income"
        ? "Income"
        : updates.type === "budget"
        ? "Budget"
        : undefined);
    const payload: Record<string, any> = {
      ...updates,
      date: today,
      transaction_date: today,
      record_date: today,
    };

    if (updates.type != null) {
      payload.transaction_type = updates.type;
      payload.record_type = updates.type;
    }
    if (updates.expenseType != null) {
      payload.expense_type = updates.expenseType;
    }
    if (resolvedCategory != null) {
      payload.category = resolvedCategory;
      payload.expense_category = resolvedCategory;
      payload.record_category = resolvedCategory;
    }
    if (updates.quantity != null && Number.isFinite(Number(updates.quantity))) {
      payload.qty = Number(updates.quantity);
    }

    return payload;
  };

  useEffect(() => {
    const bootstrap = async () => {
      setLoading(true);
      try {
        const authToken =
          localStorage.getItem("token") ||
          localStorage.getItem("farmtrack_access_token");
        const authHeaders: HeadersInit = {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        };
        const profileRes = await fetch(`${BASE_URL}/users/me`, {
          headers: authHeaders,
        });
        const profileData = await parseResponse<any>(profileRes);
        const normalizedUser = normalizeUser(profileData);
        setUser(normalizedUser);

        const cropsRes = await fetch(`${BASE_URL}/farms`, {
          headers: authHeaders,
        });
        const cropsData = await parseResponse<any[]>(cropsRes);
        const normalizedCrops = Array.isArray(cropsData)
          ? cropsData.map(normalizeCrop)
          : [];
        setCrops(normalizedCrops);

        const scheduleRequests = normalizedCrops.map((crop) =>
          fetch(`${BASE_URL}/scheduling/farm-cycle/${crop.id}`, {
            headers: authHeaders,
          })
        );

        const [scheduleResponses, transactionsResponse] = await Promise.all([
          Promise.all(scheduleRequests),
          fetch(`${BASE_URL}/financial/records`, {
            headers: authHeaders,
          }),
        ]);

        const schedulePayloads = await Promise.all(
          scheduleResponses.map((res) => parseResponse<any | any[]>(res))
        );
        const transactionPayload = await parseResponse<any | any[]>(
          transactionsResponse
        );

        const scheduleItems = schedulePayloads.flatMap((item) =>
          Array.isArray(item) ? item : [item]
        );
        const transactionItems = (Array.isArray(transactionPayload)
          ? transactionPayload
          : [transactionPayload]
        ).flatMap((item) =>
          Array.isArray(item) ? item : [item]
        );

        setSchedules(scheduleItems.filter(Boolean).map(normalizeSchedule));
        setTransactions(
          transactionItems.filter(Boolean).map(normalizeTransaction)
        );
      } catch (error) {
        console.error("Failed to load app data:", error);
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []);

  const addCrop = async (crop: Omit<Crop, "id" | "createdAt">) => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("farmtrack_access_token");
    if (!token) {
      throw new Error("Missing auth token. Please sign in again.");
    }

    const response = await fetch(`${BASE_URL}/farms`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "ngrok-skip-browser-warning": "true",
      },
      body: JSON.stringify({
        name: crop.fieldName,
        cropType: crop.cropType,
        size: crop.size,
        budget: crop.budget,
      }),
    });
    if (response.status !== 200 && response.status !== 201) {
      const payload = await response.json().catch(() => ({}));
      const detail = payload?.detail;
      const message =
        payload?.message ||
        (Array.isArray(detail)
          ? detail.map((d: any) => d?.msg || JSON.stringify(d)).join("; ")
          : typeof detail === "string"
          ? detail
          : detail
          ? JSON.stringify(detail)
          : null) ||
        `Failed to save crop (HTTP ${response.status})`;
      throw new Error(message);
    }
    const data = await parseResponse<any>(response);
    const createdCrop = normalizeCrop({
      ...data,
      budget:
        data?.budget ??
        data?.initial_budget ??
        data?.allocated_budget ??
        data?.projected_budget ??
        crop.budget,
      size: data?.size ?? data?.hectares ?? crop.size,
      fieldName: data?.fieldName ?? data?.name ?? crop.fieldName,
      cropType: data?.cropType ?? data?.crop_type ?? crop.cropType,
    });
    setCrops((prev) => [...prev, createdCrop]);
  };

  const deleteCrop = async (id: string) => {
    const response = await apiFetch(`/farms/${id}`, { method: "DELETE" });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(payload?.message || "Failed to delete crop");
    }
    setCrops((prev) => prev.filter((c) => c.id !== id));
    setSchedules((prev) => prev.filter((s) => s.cropId !== id));
    setTransactions((prev) => prev.filter((t) => t.cropId !== id));
  };

  const addSchedule = async (schedule: Omit<Schedule, "id">) => {
    const numericFieldId = Number(schedule.cropId);
    if (!Number.isFinite(numericFieldId)) {
      throw new Error(
        "Invalid field_id. This endpoint requires a numeric field id."
      );
    }

    const scheduledDate = schedule.startDate.includes("T")
      ? schedule.startDate
      : `${schedule.startDate}T00:00:00`;

    const payload: SchedulingServicePayload = {
      task_type: schedule.taskType as OperationTypeEnum,
      task_name: `${schedule.taskType.replace(/_/g, " ")} - ${schedule.fieldName}`,
      description: `${schedule.seedVariety} (${schedule.seedClassification}) on ${schedule.soilType} soil`,
      scheduled_date: scheduledDate,
      estimated_cost: 0,
      requires_dry_weather: true,
      priority: 2,
      status: "pending",
      actual_cost: null,
      field_id: numericFieldId,
      project_id: null,
    };

    let response = await apiFetch("/scheduling/service", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    // Some backends type this endpoint as List[ScheduledTaskCreate].
    if (!response.ok) {
      const firstRaw = await response.text();
      let firstPayload: any = {};
      try {
        firstPayload = firstRaw ? JSON.parse(firstRaw) : {};
      } catch {
        firstPayload = { message: firstRaw };
      }
      const detail = firstPayload?.detail;
      const expectsList =
        typeof detail === "string"
          ? detail.toLowerCase().includes("valid list")
          : Array.isArray(detail)
          ? detail.some((d) =>
              String(d?.msg ?? "").toLowerCase().includes("valid list")
            )
          : false;

      if (expectsList) {
        response = await apiFetch("/scheduling/service", {
          method: "POST",
          body: JSON.stringify([payload]),
        });
      } else {
        // Re-throw with normalized parser for consistent frontend alerts.
        const message =
          firstPayload?.message ||
          (Array.isArray(detail)
            ? detail.map((d: any) => d?.msg || JSON.stringify(d)).join("; ")
            : typeof detail === "string"
            ? detail
            : detail
            ? JSON.stringify(detail)
            : null) ||
          "Request failed";
        throw new Error(message);
      }
    }

    const data = await parseResponse<any>(response);
    const rawPhases = data?.phases ?? data?.tasks ?? data?.schedule ?? [];
    const phases = Array.isArray(rawPhases)
      ? rawPhases.map((phase: any) => ({
          title: phase.title ?? phase.task_name ?? phase.task_type ?? "Task",
          date:
            phase.date ??
            phase.scheduled_date ??
            schedule.startDate,
          description: phase.description ?? "",
          status:
            phase.status === "completed" || phase.status === "today"
              ? phase.status
              : "upcoming",
          icon: phase.icon ?? "🌱",
        }))
      : [];

    const newSchedule: Schedule = {
      id: String(data.id ?? data._id ?? Date.now()),
      cropId: String(schedule.cropId),
      fieldName: data.fieldName ?? schedule.fieldName,
      soilType: data.soilType ?? schedule.soilType,
      seedVariety: data.seedVariety ?? schedule.seedVariety,
      seedClassification: data.seedClassification ?? schedule.seedClassification,
      taskType: data.taskType ?? schedule.taskType,
      startDate: data.startDate ?? schedule.startDate,
      phases: phases.length > 0 ? phases : schedule.phases ?? [],
    };

    setSchedules((prev) => {
      const withoutCropSchedule = prev.filter((s) => s.cropId !== newSchedule.cropId);
      return [...withoutCropSchedule, newSchedule];
    });
  };

  const addTransaction = async (
    transaction: Omit<Transaction, "id" | "date">
  ) => {
    const response = await apiFetch("/financial/records", {
      method: "POST",
      body: JSON.stringify(buildFinancialCreatePayload(transaction)),
    });
    const data = await parseResponse<any>(response);
    const newTransaction = normalizeTransaction(data);
    setTransactions((prev) => [...prev, newTransaction]);
  };

  const updateTransaction = async (id: string, updates: Partial<Transaction>) => {
    const response = await apiFetch(`/financial/records/${id}`, {
      method: "PUT",
      body: JSON.stringify(buildFinancialUpdatePayload(updates)),
    });
    const data = await parseResponse<any>(response);
    const updated = normalizeTransaction(data);

    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
    );
  };

  const deleteTransaction = async (id: string) => {
    const response = await apiFetch(`/financial/records/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(payload?.message || "Failed to delete transaction");
    }
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        crops,
        addCrop,
        deleteCrop,
        schedules,
        addSchedule,
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        weatherData,
        setWeatherData,
        loading,
        setLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}
