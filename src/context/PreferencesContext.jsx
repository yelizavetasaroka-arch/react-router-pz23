import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useAuth } from "./AuthContext";

const PreferencesContext = createContext(null);

const THEME_KEY_PREFIX = "serverpulse_pz24_theme_";
const LANG_KEY_PREFIX = "serverpulse_pz24_lang_";
const DEFAULT_PREFS = { theme: "light", lang: "ru" };

const DICTIONARY = {
  ru: {
    brand: "ServerPulse Monitor",
    home: "Главная",
    catalog: "Каталог",
    about: "О проекте",
    dashboard: "Панель управления",
    login: "Войти",
    register: "Регистрация",
    logout: "Выйти",
    watchlist: "Избранное",
    themeLight: "Светлая",
    themeDark: "Тёмная",
    addToWatchlist: "В избранное",
    removeFromWatchlist: "Убрать",
    emptyWatchlist: "Список отслеживаемых узлов пуст.",
    goToCatalog: "Перейти в каталог",
    clearWatchlist: "Очистить",
    details: "Подробнее",
    backToCatalog: "Назад к каталогу",
    region: "Регион",
    cpu: "CPU",
    ram: "RAM",

    // Статусы и метки замеров
    statusCritical: "Критическая нагрузка",
    statusWarning: "Повышенная нагрузка",
    statusActive: "Активен",
    initialMeasurement: "Исходный замер",

    // HomePage
    heroTitle: "Контроль состояния серверной инфраструктуры",
    heroSubtitle:
      "Единая панель наблюдения за узлами, загрузкой вычислительных ресурсов и статусами сервисов с клиентской маршрутизацией на React Router v6.",
    openCatalog: "Открыть каталог серверов",
    openDashboard: "Перейти в панель управления",
    totalNodes: "Всего узлов",
    stableWork: "Стабильная работа",
    needAttention: "Требуют внимания",

    // CatalogPage & CatalogItemPage
    catalogSubtitle:
      "Выберите узел для просмотра подробных метрик и параметров подключения.",
    nodeNotFound: "Узел не найден",
    nodeNotFoundText: "отсутствует в каталоге.",
    returnToCatalog: "Вернуться в каталог",
    itemSubtitlePrefix: "Детальная карточка узла · параметр маршрута",
    ipAddress: "IP-адрес",
    osLabel: "Операционная система",
    osShort: "ОС",
    cpuLoad: "Загрузка CPU",
    ramUsage: "Использование RAM",
    diskUsed: "Занято на диске",
    networkTraffic: "Сетевой трафик",
    metricsHistory: "История замеров метрик",
    diskShort: "Disk",
    netShort: "Net",

    // DashboardPage
    dashboardSubtitlePrefix: "Защищённый маршрут",
    userLabel: "пользователь",
    roleLabel: "роль",
    userRoleNoticeBefore: "Режим просмотра и добавления замеров (роль",
    userRoleNoticeMid:
      "). Создание, изменение и удаление узлов доступны для роли",
    userRoleNoticeAfter: ".",

    // AddServerForm
    addServerTitle: "Добавить сервер",
    addServerSubtitleBefore: "Доступно только для роли",
    addServerSubtitleAfter: "Узел сразу появится в каталоге.",
    adminOnly: "Admin only",
    serverAddedNotice: "Сервер добавлен в каталог (ID:",
    openCard: "Открыть карточку",
    nodeName: "Имя узла",
    initialCpu: "Начальный CPU (%)",
    initialRam: "Начальный RAM (%)",
    initialDisk: "Начальный Disk (%)",
    networkKbpsLabel: "Сетевой трафик (Kbps)",
    addServerBtn: "Добавить сервер",

    // ServerManagementList
    crudTitle: "Список серверов (CRUD)",
    crudSubtitleBefore:
      "Добавление замеров доступно всем авторизованным пользователям; изменение и удаление — только администратору (",
    crudSubtitleAfter: ").",
    emptyServers: "Серверов пока нет. Добавьте узел в форме выше.",
    cardBtn: "Карточка",
    addMetricBtn: "+ Метрика",
    editBtn: "Изменить",
    deleteBtn: "Удалить",
    newMetricFor: "Новый замер для",
    saveMetricBtn: "Сохранить замер",
    closeBtn: "Закрыть",
    editNodeTitle: "Редактирование узла",
    saveBtn: "Сохранить",
    cancelBtn: "Отмена",
    nodeUpdatedNotice: (name) => `Узел «${name}» обновлён.`,
    metricAddedNotice: (name) => `Добавлен новый замер для «${name}».`,
    deleteConfirm: (name, ip) => `Удалить сервер «${name}» (${ip})?`,
    nodeDeletedNotice: (name) => `Сервер «${name}» удалён.`,

    // LoginPage
    loginTitle: "Вход",
    emailLabel: "Электронная почта",
    passwordLabel: "Пароль",
    submitLogin: "Войти",
    submitRegister: "Зарегистрироваться",
    userSavedInfo: "Пользователь сохранён в users.json. Теперь войдите.",
    invalidCredentials: "Неверная почта или пароль.",

    // NotFoundPage
    notFoundTitle: "Страница не найдена",
    notFoundSubtitle:
      "Проверьте адрес страницы или вернитесь на главный экран.",
    goHome: "На главную",

    // AboutPage
    aboutTitle: "О системе ServerPulse Monitor",
    aboutSubtitle:
      "Клиентский интерфейс мониторинга серверных узлов, метрик нагрузки и ролевого управления инфраструктурой.",
    purposeTitle: "Назначение платформы",
    purposeText:
      "Веб-приложение позволяет отслеживать состояние серверов, фиксировать новые замеры ресурсов и управлять составом узлов без перезагрузки страницы.",
    nodesInMonitoring: "Узлов в мониторинге",
    avgCpuLoad: "Средняя загрузка CPU",
    critThreshold: "Порог критической нагрузки",
    warnThreshold: "Порог предупреждения",
    featuresTitle: "Возможности интерфейса",
    featCatalogTitle: "Каталог и карточки:",
    featCatalogText:
      "обзор узлов, индикаторы CPU/RAM, детальные параметры и история замеров по динамическому адресу",
    featMetricsTitle: "Добавление метрик:",
    featMetricsText:
      "фиксация новых показателей CPU, RAM, Disk и Network с автоматическим пересчётом статуса узла.",
    featAdminTitle: "Управление узлами (admin):",
    featAdminText:
      "создание, редактирование и удаление серверов в защищённой панели управления.",
    featValidationTitle: "Валидация полей:",
    featValidationText:
      "ограничение длины ввода, проверка IPv4 и числовых диапазонов в реальном времени.",
    sectionsTitle: "Разделы и доступ",
    publicSections: "Публичные разделы",
    publicSectionsValue: "Главная (/), Каталог (/catalog), О проекте (/about)",
    authRedirects: "Авторизация и редиректы",
    authRedirectsValue: "Вход (/login) с возвратом на запрошенный маршрут",
    protectedSection: "Защищённый раздел",
    protectedSectionValue: "Панель управления (/dashboard) по флагу isAuth",
    readyCtaTitle: "Готова проверить работу узлов и метрик?",
    readyCtaSubtitle:
      "Перейдите в каталог серверов или откройте защищённую панель управления.",
    serverCatalogBtn: "Каталог серверов",
  },
  en: {
    brand: "ServerPulse Monitor",
    home: "Home",
    catalog: "Catalog",
    about: "About",
    dashboard: "Dashboard",
    login: "Sign in",
    register: "Sign up",
    logout: "Sign out",
    watchlist: "Watchlist",
    themeLight: "Light",
    themeDark: "Dark",
    addToWatchlist: "Watch",
    removeFromWatchlist: "Remove",
    emptyWatchlist: "No watched nodes yet.",
    goToCatalog: "Go to catalog",
    clearWatchlist: "Clear",
    details: "Details",
    backToCatalog: "Back to catalog",
    region: "Region",
    cpu: "CPU",
    ram: "RAM",

    // Statuses & metric labels
    statusCritical: "Critical load",
    statusWarning: "Elevated load",
    statusActive: "Active",
    initialMeasurement: "Initial reading",

    // HomePage
    heroTitle: "Server Infrastructure Monitoring",
    heroSubtitle:
      "Unified console for observing nodes, compute load, and service statuses with client-side routing in React Router v6.",
    openCatalog: "Open server catalog",
    openDashboard: "Go to dashboard",
    totalNodes: "Total nodes",
    stableWork: "Healthy",
    needAttention: "Needs attention",

    // CatalogPage & CatalogItemPage
    catalogSubtitle:
      "Select a node to inspect detailed metrics and connection parameters.",
    nodeNotFound: "Node not found",
    nodeNotFoundText: "is not in the catalog.",
    returnToCatalog: "Back to catalog",
    itemSubtitlePrefix: "Node details · route parameter",
    ipAddress: "IP address",
    osLabel: "Operating system",
    osShort: "OS",
    cpuLoad: "CPU load",
    ramUsage: "RAM usage",
    diskUsed: "Disk usage",
    networkTraffic: "Network traffic",
    metricsHistory: "Metrics history",
    diskShort: "Disk",
    netShort: "Net",

    // DashboardPage
    dashboardSubtitlePrefix: "Protected route",
    userLabel: "user",
    roleLabel: "role",
    userRoleNoticeBefore: "Read-only and metric recording mode (role",
    userRoleNoticeMid: "). Creating, editing, and deleting nodes requires role",
    userRoleNoticeAfter: ".",

    // AddServerForm
    addServerTitle: "Add server",
    addServerSubtitleBefore: "Available only for role",
    addServerSubtitleAfter: "The node appears in the catalog immediately.",
    adminOnly: "Admin only",
    serverAddedNotice: "Server added to catalog (ID:",
    openCard: "Open card",
    nodeName: "Node name",
    initialCpu: "Initial CPU (%)",
    initialRam: "Initial RAM (%)",
    initialDisk: "Initial Disk (%)",
    networkKbpsLabel: "Network traffic (Kbps)",
    addServerBtn: "Add server",

    // ServerManagementList
    crudTitle: "Server list (CRUD)",
    crudSubtitleBefore:
      "Adding metrics is available to all signed-in users; editing and deleting are restricted to administrators (",
    crudSubtitleAfter: ").",
    emptyServers: "No servers yet. Add a node in the form above.",
    cardBtn: "Card",
    addMetricBtn: "+ Metric",
    editBtn: "Edit",
    deleteBtn: "Delete",
    newMetricFor: "New reading for",
    saveMetricBtn: "Save reading",
    closeBtn: "Close",
    editNodeTitle: "Edit node",
    saveBtn: "Save",
    cancelBtn: "Cancel",
    nodeUpdatedNotice: (name) => `Node “${name}” updated.`,
    metricAddedNotice: (name) => `Added a new reading for “${name}”.`,
    deleteConfirm: (name, ip) => `Delete server “${name}” (${ip})?`,
    nodeDeletedNotice: (name) => `Server “${name}” deleted.`,

    // LoginPage
    loginTitle: "Sign in",
    emailLabel: "Email",
    passwordLabel: "Password",
    submitLogin: "Sign in",
    submitRegister: "Create account",
    userSavedInfo: "User saved to users.json. Please sign in.",
    invalidCredentials: "Invalid email or password.",

    // NotFoundPage
    notFoundTitle: "Page not found",
    notFoundSubtitle: "Check the URL or return to the home screen.",
    goHome: "Back to home",

    // AboutPage
    aboutTitle: "About ServerPulse Monitor",
    aboutSubtitle:
      "Client interface for monitoring server nodes, load metrics, and role-based infrastructure management.",
    purposeTitle: "Platform purpose",
    purposeText:
      "The web app lets you track server health, record new resource measurements, and manage nodes without reloading the page.",
    nodesInMonitoring: "Monitored nodes",
    avgCpuLoad: "Average CPU load",
    critThreshold: "Critical threshold",
    warnThreshold: "Warning threshold",
    featuresTitle: "Interface capabilities",
    featCatalogTitle: "Catalog and cards:",
    featCatalogText:
      "node overview, CPU/RAM indicators, detailed specs, and measurement history at",
    featMetricsTitle: "Adding metrics:",
    featMetricsText:
      "recording new CPU, RAM, Disk, and Network values with automatic node status recalculation.",
    featAdminTitle: "Node management (admin):",
    featAdminText:
      "creating, editing, and deleting servers in the protected dashboard.",
    featValidationTitle: "Field validation:",
    featValidationText:
      "input length limits, IPv4 checks, and numeric range validation in real time.",
    sectionsTitle: "Sections and access",
    publicSections: "Public sections",
    publicSectionsValue: "Home (/), Catalog (/catalog), About (/about)",
    authRedirects: "Auth and redirects",
    authRedirectsValue: "Sign in (/login) with return to requested route",
    protectedSection: "Protected section",
    protectedSectionValue: "Dashboard (/dashboard) guarded by isAuth",
    readyCtaTitle: "Ready to test nodes and metrics?",
    readyCtaSubtitle:
      "Open the server catalog or go to the protected dashboard.",
    serverCatalogBtn: "Server catalog",
  },
};

function getUserScope(isAuth, userEmail) {
  if (!isAuth || !userEmail) return null;
  const normalized = String(userEmail).trim().toLowerCase();
  return normalized ? encodeURIComponent(normalized) : null;
}

function readStorage(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function readPrefsForScope(scope) {
  if (!scope) return DEFAULT_PREFS;

  const savedTheme = readStorage(
    `${THEME_KEY_PREFIX}${scope}`,
    DEFAULT_PREFS.theme
  );
  const savedLang = readStorage(
    `${LANG_KEY_PREFIX}${scope}`,
    DEFAULT_PREFS.lang
  );

  return {
    theme: savedTheme === "dark" ? "dark" : "light",
    lang: savedLang === "en" ? "en" : "ru",
  };
}

function applyDomPrefs(prefs) {
  document.documentElement.dataset.theme = prefs.theme;
  document.documentElement.lang = prefs.lang;
}

export function PreferencesProvider({ children }) {
  const { isAuth, userEmail } = useAuth();
  const scope = getUserScope(isAuth, userEmail);

  const [prefs, setPrefs] = useState(() => {
    const initial = readPrefsForScope(scope);
    applyDomPrefs(initial);
    return initial;
  });

  const prevScopeRef = useRef(scope);
  const skipNextSaveRef = useRef(false);

  useLayoutEffect(() => {
    if (prevScopeRef.current !== scope) {
      prevScopeRef.current = scope;
      const nextPrefs = readPrefsForScope(scope);
      skipNextSaveRef.current = true;
      setPrefs(nextPrefs);
      applyDomPrefs(nextPrefs);
    }
  }, [scope]);

  useEffect(() => {
    applyDomPrefs(prefs);
  }, [prefs]);

  useEffect(() => {
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }
    if (!scope) return;

    try {
      localStorage.setItem(`${THEME_KEY_PREFIX}${scope}`, prefs.theme);
      localStorage.setItem(`${LANG_KEY_PREFIX}${scope}`, prefs.lang);
    } catch {
      // Игнорируем ограничения приватного режима/хранилища
    }
  }, [scope, prefs.theme, prefs.lang]);

  const setTheme = (theme) => {
    setPrefs((prev) => ({
      ...prev,
      theme: theme === "dark" ? "dark" : "light",
    }));
  };

  const toggleTheme = () => {
    setPrefs((prev) => ({
      ...prev,
      theme: prev.theme === "light" ? "dark" : "light",
    }));
  };

  const setLang = (nextLang) => {
    setPrefs((prev) => {
      const resolved =
        typeof nextLang === "function" ? nextLang(prev.lang) : nextLang;
      return {
        ...prev,
        lang: resolved === "en" ? "en" : "ru",
      };
    });
  };

  const value = useMemo(
    () => ({
      theme: prefs.theme,
      setTheme,
      toggleTheme,
      lang: prefs.lang,
      setLang,
      t: DICTIONARY[prefs.lang] || DICTIONARY.ru,
    }),
    [prefs.theme, prefs.lang]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used inside PreferencesProvider");
  }
  return ctx;
}