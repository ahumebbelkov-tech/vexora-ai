import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback
} from "react";

import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  AudioLines,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clapperboard,
  Clock3,
  Cloud,
  Code2,
  Command,
  Copy,
  Crop,
  Download,
  FileVideo,
  Film,
  Folder,
  FolderOpen,
  Gauge,
  Globe,
  Grid2X2,
  HardDrive,
  History,
  Home,
  Image,
  Info,
  Languages,
  LayoutDashboard,
  Link,
  ListVideo,
  LoaderCircle,
  Lock,
  Maximize2,
  Menu,
  MessageSquare,
  Monitor,
  Moon,
  MoreHorizontal,
  Music,
  Pause,
  Play,
  Plus,
  Scissors,
  Search,
  Settings,
  Shield,
  Sparkles,
  Subtitles,
  Sun,
  Trash2,
  Upload,
  Video,
  WandSparkles,
  X,
  Zap
} from "lucide-react";

const APP_VERSION = "2.0.0";
const STORAGE_KEY = "vexora_ai_projects_v2";
const SETTINGS_KEY = "vexora_ai_settings_v2";

const DEFAULT_SETTINGS = {
  language: "uk",
  theme: "dark",
  quality: "1080p",
  format: "9:16",
  duration: 45,
  clipCount: 5,
  subtitles: true,
  autoCrop: true,
  music: false
};

const TRANSLATIONS = {
  uk: {
    dashboard: "Головна",
    create: "Створити кліпи",
    projects: "Мої проєкти",
    history: "Історія",
    settings: "Налаштування",
    workspace: "Робочий простір",
    newProject: "Новий проєкт",
    welcome: "Перетворюй довгі відео на короткі кліпи",
    welcomeText: "Завантаж відео або додай посилання. VEXORA AI допоможе підготувати контент для соціальних мереж.",
    startCreating: "Створити кліпи",
    recentProjects: "Останні проєкти",
    viewAll: "Переглянути всі",
    totalProjects: "Усього проєктів",
    totalClips: "Створено кліпів",
    processing: "В обробці",
    storage: "Локальні файли",
    quickStart: "Швидкий старт",
    uploadVideo: "Завантажити відео",
    pasteLink: "Вставити посилання",
    dropVideo: "Перетягни відео сюди",
    orBrowse: "або вибери файл на пристрої",
    browseFiles: "Вибрати файл",
    videoLink: "Посилання на відео",
    enterLink: "Встав URL відео...",
    addLink: "Додати посилання",
    videoSettings: "Параметри кліпів",
    duration: "Тривалість кліпу",
    clipCount: "Кількість кліпів",
    format: "Формат відео",
    quality: "Якість",
    subtitles: "Субтитри",
    autoCrop: "Автоматичне кадрування",
    backgroundMusic: "Фонова музика",
    generate: "Почати обробку",
    selectedVideo: "Вибране відео",
    remove: "Видалити",
    seconds: "секунд",
    clips: "кліпів",
    minutes: "хв",
    noProjects: "Проєктів поки немає",
    noProjectsText: "Тут з'являться твої створені проєкти.",
    createFirst: "Створити перший проєкт",
    allProjects: "Усі проєкти",
    search: "Пошук",
    language: "Мова",
    appearance: "Зовнішній вигляд",
    darkMode: "Темна тема",
    save: "Зберегти",
    cancel: "Скасувати",
    delete: "Видалити",
    ready: "Готово",
    draft: "Чернетка",
    failed: "Помилка",
    comingSoon: "Незабаром",
    backendNotice: "Обробка відео ще не підключена",
    backendText: "Інтерфейс готовий, але для справжньої AI-нарізки потрібен окремий сервер обробки відео.",
    localPreview: "Локальний перегляд",
    noVideo: "Відео не вибрано",
    selectVideo: "Спочатку завантаж відео",
    projectName: "Назва проєкту",
    notifications: "Сповіщення",
    account: "Обліковий запис",
    freePlan: "Безкоштовний план",
    version: "Версія",
    dashboardTitle: "Твій відеопростір",
    dashboardDescription: "Усе для створення коротких відео в одному місці.",
    formatVertical: "Вертикальний",
    formatHorizontal: "Горизонтальний",
    formatSquare: "Квадратний",
    uploadLimit: "Розмір файлу залежить від доступних ресурсів пристрою.",
    processingDemo: "Демонстраційний режим",
    close: "Закрити"
  },

  ru: {
    dashboard: "Главная",
    create: "Создать клипы",
    projects: "Мои проекты",
    history: "История",
    settings: "Настройки",
    workspace: "Рабочее пространство",
    newProject: "Новый проект",
    welcome: "Превращай длинные видео в короткие клипы",
    welcomeText: "Загрузи видео или добавь ссылку. VEXORA AI поможет подготовить контент для социальных сетей.",
    startCreating: "Создать клипы",
    recentProjects: "Последние проекты",
    viewAll: "Посмотреть все",
    totalProjects: "Всего проектов",
    totalClips: "Создано клипов",
    processing: "В обработке",
    storage: "Локальные файлы",
    quickStart: "Быстрый старт",
    uploadVideo: "Загрузить видео",
    pasteLink: "Вставить ссылку",
    dropVideo: "Перетащи видео сюда",
    orBrowse: "или выбери файл на устройстве",
    browseFiles: "Выбрать файл",
    videoLink: "Ссылка на видео",
    enterLink: "Вставь URL видео...",
    addLink: "Добавить ссылку",
    videoSettings: "Параметры клипов",
    duration: "Длительность клипа",
    clipCount: "Количество клипов",
    format: "Формат видео",
    quality: "Качество",
    subtitles: "Субтитры",
    autoCrop: "Автоматическое кадрирование",
    backgroundMusic: "Фоновая музыка",
    generate: "Начать обработку",
    selectedVideo: "Выбранное видео",
    remove: "Удалить",
    seconds: "секунд",
    clips: "клипов",
    minutes: "мин",
    noProjects: "Проектов пока нет",
    noProjectsText: "Здесь появятся твои созданные проекты.",
    createFirst: "Создать первый проект",
    allProjects: "Все проекты",
    search: "Поиск",
    language: "Язык",
    appearance: "Внешний вид",
    darkMode: "Тёмная тема",
    save: "Сохранить",
    cancel: "Отмена",
    delete: "Удалить",
    ready: "Готово",
    draft: "Черновик",
    failed: "Ошибка",
    comingSoon: "Скоро",
    backendNotice: "Обработка видео ещё не подключена",
    backendText: "Интерфейс готов, но для настоящей AI-нарезки нужен отдельный сервер обработки видео.",
    localPreview: "Локальный просмотр",
    noVideo: "Видео не выбрано",
    selectVideo: "Сначала загрузи видео",
    projectName: "Название проекта",
    notifications: "Уведомления",
    account: "Аккаунт",
    freePlan: "Бесплатный план",
    version: "Версия",
    dashboardTitle: "Твоё видеопространство",
    dashboardDescription: "Всё для создания коротких видео в одном месте.",
    formatVertical: "Вертикальный",
    formatHorizontal: "Горизонтальный",
    formatSquare: "Квадратный",
    uploadLimit: "Размер файла зависит от доступных ресурсов устройства.",
    processingDemo: "Демонстрационный режим",
    close: "Закрыть"
  },

  en: {
    dashboard: "Dashboard",
    create: "Create clips",
    projects: "My projects",
    history: "History",
    settings: "Settings",
    workspace: "Workspace",
    newProject: "New project",
    welcome: "Turn long videos into short clips",
    welcomeText: "Upload a video or add a link. VEXORA AI helps prepare content for social media.",
    startCreating: "Create clips",
    recentProjects: "Recent projects",
    viewAll: "View all",
    totalProjects: "Total projects",
    totalClips: "Clips created",
    processing: "Processing",
    storage: "Local files",
    quickStart: "Quick start",
    uploadVideo: "Upload video",
    pasteLink: "Paste a link",
    dropVideo: "Drop your video here",
    orBrowse: "or choose a file from your device",
    browseFiles: "Browse files",
    videoLink: "Video link",
    enterLink: "Paste video URL...",
    addLink: "Add link",
    videoSettings: "Clip settings",
    duration: "Clip duration",
    clipCount: "Number of clips",
    format: "Video format",
    quality: "Quality",
    subtitles: "Subtitles",
    autoCrop: "Auto crop",
    backgroundMusic: "Background music",
    generate: "Start processing",
    selectedVideo: "Selected video",
    remove: "Remove",
    seconds: "seconds",
    clips: "clips",
    minutes: "min",
    noProjects: "No projects yet",
    noProjectsText: "Your created projects will appear here.",
    createFirst: "Create your first project",
    allProjects: "All projects",
    search: "Search",
    language: "Language",
    appearance: "Appearance",
    darkMode: "Dark mode",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    ready: "Ready",
    draft: "Draft",
    failed: "Failed",
    comingSoon: "Coming soon",
    backendNotice: "Video processing is not connected yet",
    backendText: "The interface is ready, but real AI clipping requires a separate video processing server.",
    localPreview: "Local preview",
    noVideo: "No video selected",
    selectVideo: "Upload a video first",
    projectName: "Project name",
    notifications: "Notifications",
    account: "Account",
    freePlan: "Free plan",
    version: "Version",
    dashboardTitle: "Your video workspace",
    dashboardDescription: "Everything you need to create short videos in one place.",
    formatVertical: "Vertical",
    formatHorizontal: "Horizontal",
    formatSquare: "Square",
    uploadLimit: "File size depends on available device resources.",
    processingDemo: "Demo mode",
    close: "Close"
  }
};

const NAVIGATION = [
  {
    section: "workspace",
    items: [
      { id: "dashboard", icon: LayoutDashboard, label: "dashboard" },
      { id: "create", icon: Scissors, label: "create" },
      { id: "projects", icon: FolderOpen, label: "projects" },
      { id: "history", icon: History, label: "history" }
    ]
  },
  {
    section: "preferences",
    items: [
      { id: "settings", icon: Settings, label: "settings" }
    ]
  }
];

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("VEXORA storage error:", error);
  }
}

function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("uk-UA", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(value));
}

function formatDuration(seconds) {
  if (!Number.isFinite(seconds)) return "00:00";

  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
}

function getFileSize(bytes) {
  if (!bytes) return "0 MB";

  const mb = bytes / (1024 * 1024);

  return mb >= 1024
    ? `${(mb / 1024).toFixed(2)} GB`
    : `${mb.toFixed(1)} MB`;
}

function isValidVideoFile(file) {
  return Boolean(file && file.type.startsWith("video/"));
}

function isValidVideoUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

function IconButton({
  icon: Icon,
  label,
  onClick,
  className = "",
  disabled = false
}) {
  return (
    <button
      type="button"
      className={`icon-button ${className}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
    >
      <Icon size={18} strokeWidth={1.8} />
    </button>
  );
}

function PrimaryButton({
  children,
  icon: Icon,
  onClick,
  disabled = false,
  loading = false,
  className = "",
  type = "button"
}) {
  return (
    <button
      type={type}
      className={`primary-button ${className}`}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? (
        <LoaderCircle size={18} className="spin" />
      ) : Icon ? (
        <Icon size={18} />
      ) : null}

      <span>{children}</span>
    </button>
  );
}

function SecondaryButton({
  children,
  icon: Icon,
  onClick,
  className = "",
  disabled = false
}) {
  return (
    <button
      type="button"
      className={`secondary-button ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {Icon && <Icon size={17} />}
      <span>{children}</span>
    </button>
  );
}

function StatusBadge({ status = "draft", t }) {
  const labels = {
    draft: t.draft,
    ready: t.ready,
    processing: t.processing,
    failed: t.failed
  };

  return (
    <span className={`status-badge status-${status}`}>
      <span className="status-dot" />
      {labels[status] || t.draft}
    </span>
  );
}

function EmptyState({
  icon: Icon = FolderOpen,
  title,
  description,
  action,
  onAction
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Icon size={30} strokeWidth={1.5} />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      {action && (
        <PrimaryButton icon={Plus} onClick={onAction}>
          {action}
        </PrimaryButton>
      )}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
  description
}) {
  return (
    <div className="setting-row">
      <div className="setting-copy">
        <strong>{label}</strong>
        {description && <p>{description}</p>}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        className={`toggle-switch ${checked ? "active" : ""}`}
        onClick={() => onChange(!checked)}
      >
        <span />
      </button>
    </div>
  );
}

function SectionHeading({ title, description, action }) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>

      {action}
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  detail,
  accent = "purple"
}) {
  return (
    <div className={`stat-card stat-${accent}`}>
      <div className="stat-card-top">
        <div className="stat-icon">
          <Icon size={20} />
        </div>
        <span className="stat-detail">{detail}</span>
      </div>

      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function VideoDropzone({
  onFile,
  fileInputRef,
  t,
  dragging,
  setDragging
}) {
  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (file) onFile(file);
  };

  return (
    <div
      className={`video-dropzone ${dragging ? "dragging" : ""}`}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <div className="dropzone-icon">
        <Upload size={28} strokeWidth={1.7} />
      </div>

      <h3>{t.dropVideo}</h3>
      <p>{t.orBrowse}</p>

      <SecondaryButton
        icon={FolderOpen}
        onClick={() => fileInputRef.current?.click()}
      >
        {t.browseFiles}
      </SecondaryButton>

      <span className="dropzone-formats">
        MP4 · MOV · WEBM · MKV
      </span>
    </div>
  );
}
function LanguagePicker({ value, onChange }) {
  const [open, setOpen] = useState(false);

  const languages = [
    { id: "uk", label: "Українська", short: "UA" },
    { id: "ru", label: "Русский", short: "RU" },
    { id: "en", label: "English", short: "EN" }
  ];

  const current = languages.find((item) => item.id === value) || languages[0];

  return (
    <div className="language-picker">
      <button
        type="button"
        className={`language-trigger ${open ? "active" : ""}`}
        onClick={() => setOpen((state) => !state)}
      >
        <Globe size={17} />
        <span>{current.short}</span>
        <ChevronDown size={14} />
      </button>

      {open && (
        <>
          <button
            className="picker-backdrop"
            aria-label="Close language menu"
            onClick={() => setOpen(false)}
          />
          <div className="language-menu">
            {languages.map((language) => (
              <button
                type="button"
                key={language.id}
                className={value === language.id ? "selected" : ""}
                onClick={() => {
                  onChange(language.id);
                  setOpen(false);
                }}
              >
                <span>{language.label}</span>
                {value === language.id && <Check size={16} />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Sidebar({
  page,
  setPage,
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
  t,
  projectsCount
}) {
  return (
    <>
      {mobileOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={[
          "sidebar",
          collapsed ? "sidebar-collapsed" : "",
          mobileOpen ? "sidebar-mobile-open" : ""
        ].join(" ")}
      >
        <div className="sidebar-brand">
          <div className="brand-mark">
            <Zap size={22} fill="currentColor" />
          </div>

          {!collapsed && (
            <div className="brand-copy">
              <strong>VEXORA<span>AI</span></strong>
              <small>VIDEO WORKSPACE</small>
            </div>
          )}

          <button
            className="sidebar-collapse"
            onClick={() => setCollapsed((state) => !state)}
            aria-label="Collapse sidebar"
          >
            <ChevronLeft size={17} />
          </button>
        </div>

        <div className="sidebar-plan">
          <div className="plan-icon">
            <Sparkles size={17} />
          </div>
          {!collapsed && (
            <div>
              <strong>{t.freePlan}</strong>
              <span>Personal workspace</span>
            </div>
          )}
        </div>

        <nav className="sidebar-navigation">
          {NAVIGATION.map((group) => (
            <div className="nav-group" key={group.section}>
              {!collapsed && (
                <div className="nav-group-title">
                  {group.section === "workspace"
                    ? t.workspace
                    : t.settings}
                </div>
              )}

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    type="button"
                    key={item.id}
                    className={`nav-item ${page === item.id ? "active" : ""}`}
                    onClick={() => {
                      setPage(item.id);
                      setMobileOpen(false);
                    }}
                    title={collapsed ? t[item.label] : undefined}
                  >
                    <Icon size={19} strokeWidth={1.8} />

                    {!collapsed && <span>{t[item.label]}</span>}

                    {item.id === "projects" && projectsCount > 0 && !collapsed && (
                      <span className="nav-count">{projectsCount}</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">
              <CircleHelp size={19} />
            </div>

            {!collapsed && (
              <div>
                <strong>Need help?</strong>
                <span>VEXORA AI · v{APP_VERSION}</span>
              </div>
            )}
          </div>

          <div className="sidebar-footer">
            <span>POWERED BY VEXORA</span>
          </div>
        </div>
      </aside>
    </>
  );
}

function Topbar({
  page,
  setMobileOpen,
  language,
  setLanguage,
  t
}) {
  const pageTitles = {
    dashboard: t.dashboard,
    create: t.create,
    projects: t.projects,
    history: t.history,
    settings: t.settings
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <IconButton
          icon={Menu}
          label="Open navigation"
          className="mobile-menu-button"
          onClick={() => setMobileOpen(true)}
        />

        <div className="breadcrumb">
          <span>VEXORA AI</span>
          <ChevronRight size={14} />
          <strong>{pageTitles[page] || t.dashboard}</strong>
        </div>
      </div>

      <div className="topbar-actions">
        <span className="topbar-plan">
          <span className="online-dot" />
          {t.freePlan}
        </span>

        <LanguagePicker value={language} onChange={setLanguage} />

        <div className="topbar-avatar">V</div>
      </div>
    </header>
  );
}

function DashboardPage({
  projects,
  setPage,
  t
}) {
  const totalClips = projects.reduce(
    (total, project) => total + (project.clipCount || 0),
    0
  );

  const processingCount = projects.filter(
    (project) => project.status === "processing"
  ).length;

  const recentProjects = projects.slice(0, 4);

  return (
    <div className="page-content dashboard-page">
      <section className="hero-panel">
        <div className="hero-background-glow" />
        <div className="hero-grid-pattern" />

        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            AI VIDEO WORKSPACE
          </div>

          <h1>
            {t.welcome.split(" ").slice(0, 3).join(" ")}
            <br />
            <span>{t.welcome.split(" ").slice(3).join(" ")}</span>
          </h1>

          <p>{t.welcomeText}</p>

          <div className="hero-actions">
            <PrimaryButton
              icon={Sparkles}
              onClick={() => setPage("create")}
            >
              {t.startCreating}
            </PrimaryButton>

            <SecondaryButton
              icon={FolderOpen}
              onClick={() => setPage("projects")}
            >
              {t.projects}
            </SecondaryButton>
          </div>

          <div className="hero-supported">
            <span><Video size={14} /> MP4</span>
            <span><Clapperboard size={14} /> MOV</span>
            <span><Film size={14} /> WEBM</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-orbit orbit-one" />
          <div className="hero-visual-orbit orbit-two" />

          <div className="hero-video-card">
            <div className="hero-video-top">
              <span className="hero-video-dot" />
              <span>VEXORA ENGINE</span>
              <MoreHorizontal size={17} />
            </div>

            <div className="hero-video-preview">
              <div className="hero-video-play">
                <Play size={25} fill="currentColor" />
              </div>
              <div className="hero-video-caption">
                INTELLIGENT CLIP CREATION
              </div>
            </div>

            <div className="hero-timeline">
              <div className="timeline-track">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="timeline-marker" />
            </div>

            <div className="hero-video-bottom">
              <span><Activity size={13} /> READY TO CREATE</span>
              <span>AI / 02</span>
            </div>
          </div>

          <div className="hero-floating-tag">
            <Sparkles size={15} />
            Smart workflow
          </div>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard
          icon={FolderOpen}
          label={t.totalProjects}
          value={projects.length}
          detail="PROJECTS"
          accent="purple"
        />

        <StatCard
          icon={Scissors}
          label={t.totalClips}
          value={totalClips}
          detail="CLIPS"
          accent="blue"
        />

        <StatCard
          icon={Activity}
          label={t.processing}
          value={processingCount}
          detail="LIVE"
          accent="green"
        />

        <StatCard
          icon={HardDrive}
          label={t.storage}
          value="Local"
          detail="DEVICE"
          accent="orange"
        />
      </section>

      <section className="quick-start-section">
        <SectionHeading
          title={t.quickStart}
          description={t.dashboardDescription}
        />

        <div className="quick-start-grid">
          <button
            type="button"
            className="quick-start-card"
            onClick={() => setPage("create")}
          >
            <div className="quick-card-icon purple-icon">
              <Upload size={22} />
            </div>
            <div className="quick-card-copy">
              <strong>{t.uploadVideo}</strong>
              <span>MP4, MOV, WEBM</span>
            </div>
            <ArrowRight size={18} />
          </button>

          <button
            type="button"
            className="quick-start-card"
            onClick={() => setPage("create")}
          >
            <div className="quick-card-icon blue-icon">
              <Link size={22} />
            </div>
            <div className="quick-card-copy">
              <strong>{t.pasteLink}</strong>
              <span>YouTube and other sources</span>
            </div>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <section className="recent-projects-section">
        <SectionHeading
          title={t.recentProjects}
          action={
            <SecondaryButton
              icon={ArrowRight}
              onClick={() => setPage("projects")}
            >
              {t.viewAll}
            </SecondaryButton>
          }
        />

        {recentProjects.length === 0 ? (
          <EmptyState
            icon={Film}
            title={t.noProjects}
            description={t.noProjectsText}
            action={t.createFirst}
            onAction={() => setPage("create")}
          />
        ) : (
          <div className="project-grid">
            {recentProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                t={t}
                onClick={() => setPage("projects")}
              />
            ))}
          </div>
        )}
      </section>

      <div className="dashboard-notice">
        <Info size={18} />
        <div>
          <strong>{t.backendNotice}</strong>
          <p>{t.backendText}</p>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, t, onClick }) {
  return (
    <button
      type="button"
      className="project-card"
      onClick={onClick}
    >
      <div className="project-thumbnail">
        <div className="project-thumbnail-overlay">
          <Film size={29} />
        </div>

        <span className="project-format">
          {project.format || "9:16"}
        </span>

        <span className="project-duration">
          {project.duration || "00:00"}
        </span>
      </div>

      <div className="project-card-info">
        <div className="project-card-title">
          <strong>{project.name}</strong>
          <MoreHorizontal size={17} />
        </div>

        <div className="project-card-meta">
          <span>{formatDate(project.createdAt)}</span>
          <StatusBadge status={project.status || "draft"} t={t} />
        </div>
      </div>
    </button>
  );
}

function CreatePage({
  t,
  settings,
  setSettings,
  selectedFile,
  setSelectedFile,
  videoUrl,
  setVideoUrl,
  onGenerate,
  projects
}) {
  const fileInputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [sourceMode, setSourceMode] = useState("upload");
  const [linkInput, setLinkInput] = useState("");
  const [fileError, setFileError] = useState("");
  const [linkError, setLinkError] = useState("");
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const previewRef = useRef(null);

  const handleFile = useCallback((file) => {
    setFileError("");

    if (!isValidVideoFile(file)) {
      setFileError("Будь ласка, вибери відеофайл.");
      return;
    }

    if (videoUrl && videoUrl.startsWith("blob:")) {
      URL.revokeObjectURL(videoUrl);
    }

    const localUrl = URL.createObjectURL(file);

    setSelectedFile(file);
    setVideoUrl(localUrl);
  }, [videoUrl, setSelectedFile, setVideoUrl]);

  const removeFile = () => {
    if (videoUrl && videoUrl.startsWith("blob:")) {
      URL.revokeObjectURL(videoUrl);
    }

    setSelectedFile(null);
    setVideoUrl("");
    setFileError("");
    setPreviewPlaying(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const addLink = () => {
    setLinkError("");

    if (!isValidVideoUrl(linkInput)) {
      setLinkError("Введи коректне посилання, яке починається з https://");
      return;
    }

    setVideoUrl(linkInput.trim());
    setSelectedFile(null);
    setLinkInput("");
    setLinkError("");
  };

  const updateSetting = (key, value) => {
    setSettings((current) => ({
      ...current,
      [key]: value
    }));
  };

  const hasVideo = Boolean(selectedFile || videoUrl);

  return (
    <div className="page-content create-page">
      <div className="page-intro">
        <div>
          <div className="page-eyebrow">CREATION STUDIO / 01</div>
          <h1>{t.create}</h1>
          <p>{t.welcomeText}</p>
        </div>

        <div className="creation-status">
          <span className="online-dot" />
          {t.processingDemo}
        </div>
      </div>

      <div className="editor-layout">
        <div className="editor-main">
          <section className="editor-panel">
            <div className="editor-panel-heading">
              <div>
                <h2>01. {t.uploadVideo}</h2>
                <p>Choose your video source</p>
              </div>

              <span className="step-indicator">01 / 03</span>
            </div>

            <div className="source-tabs">
              <button
                type="button"
                className={sourceMode === "upload" ? "active" : ""}
                onClick={() => setSourceMode("upload")}
              >
                <Upload size={17} />
                {t.uploadVideo}
              </button>

              <button
                type="button"
                className={sourceMode === "link" ? "active" : ""}
                onClick={() => setSourceMode("link")}
              >
                <Link size={17} />
                {t.pasteLink}
              </button>
            </div>

            {sourceMode === "upload" ? (
              <>
                {!hasVideo ? (
                  <VideoDropzone
                    onFile={handleFile}
                    fileInputRef={fileInputRef}
                    t={t}
                    dragging={dragging}
                    setDragging={setDragging}
                  />
                ) : (
                  <div className="selected-video-card">
                    <div className="selected-video-icon">
                      <FileVideo size={27} />
                    </div>

                    <div className="selected-video-info">
                      <strong>
                        {selectedFile?.name || "External video"}
                      </strong>
                      <span>
                        {selectedFile
                          ? getFileSize(selectedFile.size)
                          : videoUrl}
                      </span>
                    </div>

                    <IconButton
                      icon={Trash2}
                      label={t.remove}
                      onClick={removeFile}
                    />
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  hidden
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) handleFile(file);
                  }}
                />
              </>
            ) : (
              <div className="link-input-panel">
                <label>{t.videoLink}</label>

                <div className="link-input-row">
                  <div className="link-input-wrap">
                    <Link size={18} />
                    <input
                      type="url"
                      value={linkInput}
                      onChange={(event) => setLinkInput(event.target.value)}
                      placeholder={t.enterLink}
                    />
                  </div>

                  <PrimaryButton
                    icon={Plus}
                    onClick={addLink}
                  >
                    {t.addLink}
                  </PrimaryButton>
                </div>

                {linkError && (
                  <div className="form-error">{linkError}</div>
                )}

                <p className="input-hint">
                  Посилання зберігається як джерело. Завантаження відео із зовнішніх платформ ще не підключене.
                </p>
              </div>
            )}

            {fileError && (
              <div className="form-error">{fileError}</div>
            )}

            <p className="upload-hint">
              <Info size={14} />
              {t.uploadLimit}
            </p>
          </section>

          <section className="editor-panel">
            <div className="editor-panel-heading">
              <div>
                <h2>02. {t.videoSettings}</h2>
                <p>Customize your output</p>
              </div>

              <span className="step-indicator">02 / 03</span>
            </div>

            <div className="setting-block">
              <div className="setting-label-row">
                <label>{t.duration}</label>
                <strong>{settings.duration} {t.seconds}</strong>
              </div>

              <input
                className="range-input"
                type="range"
                min="15"
                max="180"
                step="5"
                value={settings.duration}
                onChange={(event) => updateSetting("duration", Number(event.target.value))}
              />

              <div className="range-labels">
                <span>15 {t.seconds}</span>
                <span>180 {t.seconds}</span>
              </div>
            </div>

            <div className="setting-block">
              <div className="setting-label-row">
                <label>{t.clipCount}</label>
                <strong>{settings.clipCount} {t.clips}</strong>
              </div>

              <div className="clip-count-options">
                {[1, 3, 5, 10, 15].map((count) => (
                  <button
                    type="button"
                    key={count}
                    className={settings.clipCount === count ? "active" : ""}
                    onClick={() => updateSetting("clipCount", count)}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            <div className="setting-block">
              <label className="block-label">{t.format}</label>

              <div className="format-options">
                {[
                  { value: "9:16", label: "9:16", description: t.formatVertical },
                  { value: "16:9", label: "16:9", description: t.formatHorizontal },
                  { value: "1:1", label: "1:1", description: t.formatSquare }
                ].map((format) => (
                  <button
                    type="button"
                    key={format.value}
                    className={`format-option ${settings.format === format.value ? "active" : ""}`}
                    onClick={() => updateSetting("format", format.value)}
                  >
                    <div className={`format-preview format-${format.value.replace(":", "-")}`} />
                    <strong>{format.label}</strong>
                    <span>{format.description}</span>
                    {settings.format === format.value && (
                      <CheckCircle2 size={16} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="setting-block">
              <label className="block-label">{t.quality}</label>

              <div className="quality-options">
                {["360p", "720p", "1080p"].map((quality) => (
                  <button
                    type="button"
                    key={quality}
                    className={settings.quality === quality ? "active" : ""}
                    onClick={() => updateSetting("quality", quality)}
                  >
                    {quality}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="editor-panel">
            <div className="editor-panel-heading">
              <div>
                <h2>03. Enhancement</h2>
                <p>Fine-tune your clips</p>
              </div>

              <span className="step-indicator">03 / 03</span>
            </div>

            <div className="enhancement-list">
              <Toggle
                checked={settings.subtitles}
                onChange={(value) => updateSetting("subtitles", value)}
                label={t.subtitles}
                description="Automatic subtitle generation"
              />

              <Toggle
                checked={settings.autoCrop}
                onChange={(value) => updateSetting("autoCrop", value)}
                label={t.autoCrop}
                description="Adapt framing to the selected format"
              />

              <Toggle
                checked={settings.music}
                onChange={(value) => updateSetting("music", value)}
                label={t.backgroundMusic}
                description="Add background music to clips"
              />
            </div>
          </section>
        </div>

        <aside className="editor-sidebar">
          <div className="preview-panel">
            <div className="preview-panel-heading">
              <div>
                <h3>{t.localPreview}</h3>
                <span>LIVE PREVIEW</span>
              </div>

              <Monitor size={18} />
            </div>

            <div className={`video-preview-frame preview-${settings.format.replace(":", "-")}`}>
              {selectedFile && videoUrl ? (
                <video
                  ref={previewRef}
                  src={videoUrl}
                  controls
                  playsInline
                  onPlay={() => setPreviewPlaying(true)}
                  onPause={() => setPreviewPlaying(false)}
                />
              ) : (
                <div className="preview-placeholder">
                  <div className="preview-placeholder-icon">
                    <Video size={29} />
                  </div>
                  <strong>{t.noVideo}</strong>
                  <span>{t.selectVideo}</span>
                </div>
              )}
            </div>

            {selectedFile && (
              <div className="preview-file-meta">
                <span>{selectedFile.name}</span>
                <span>{getFileSize(selectedFile.size)}</span>
              </div>
            )}
          </div>

          <div className="summary-panel">
            <h3>Project summary</h3>

            <div className="summary-row">
              <span>Duration</span>
              <strong>{settings.duration}s</strong>
            </div>

            <div className="summary-row">
              <span>Clips</span>
              <strong>{settings.clipCount}</strong>
            </div>

            <div className="summary-row">
              <span>Format</span>
              <strong>{settings.format}</strong>
            </div>

            <div className="summary-row">
              <span>Quality</span>
              <strong>{settings.quality}</strong>
            </div>

            <div className="summary-divider" />

            <div className="summary-row summary-total">
              <span>Estimated output</span>
              <strong>{settings.clipCount} clips</strong>
            </div>

            <PrimaryButton
              icon={Sparkles}
              className="generate-button"
              disabled={!hasVideo}
              onClick={() => onGenerate({
                selectedFile,
                videoUrl,
                settings
              })}
            >
              {t.generate}
            </PrimaryButton>

            <div className="summary-disclaimer">
              <Shield size={14} />
              <span>{t.backendNotice}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
function ProjectsPage({ projects, setPage, deleteProject, t }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = project.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      const matchesFilter =
        filter === "all" || project.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [projects, searchQuery, filter]);

  return (
    <div className="page-content">
      <div className="page-intro">
        <div>
          <div className="page-eyebrow">LIBRARY / 02</div>
          <h1>{t.allProjects}</h1>
          <p>Manage your video projects in one workspace.</p>
        </div>

        <PrimaryButton
          icon={Plus}
          onClick={() => setPage("create")}
        >
          {t.newProject}
        </PrimaryButton>
      </div>

      <div className="library-toolbar">
        <div className="search-field">
          <Search size={18} />
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={`${t.search}...`}
          />
        </div>

        <div className="filter-tabs">
          {[
            { id: "all", label: "All" },
            { id: "draft", label: t.draft },
            { id: "ready", label: t.ready },
            { id: "processing", label: t.processing }
          ].map((item) => (
            <button
              type="button"
              key={item.id}
              className={filter === item.id ? "active" : ""}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <EmptyState
          icon={FolderOpen}
          title={t.noProjects}
          description={
            searchQuery
              ? "No projects match your search."
              : t.noProjectsText
          }
          action={!searchQuery ? t.createFirst : undefined}
          onAction={() => setPage("create")}
        />
      ) : (
        <div className="project-grid library-grid">
          {filteredProjects.map((project) => (
            <div className="project-card-wrapper" key={project.id}>
              <ProjectCard
                project={project}
                t={t}
                onClick={() => setPage("history")}
              />

              <button
                type="button"
                className="project-delete-button"
                onClick={() => deleteProject(project.id)}
                title={t.delete}
                aria-label={t.delete}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function HistoryPage({ projects, setPage, t }) {
  const sortedProjects = [...projects].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
    <div className="page-content">
      <div className="page-intro">
        <div>
          <div className="page-eyebrow">ACTIVITY / 03</div>
          <h1>{t.history}</h1>
          <p>Your recent VEXORA AI activity.</p>
        </div>

        <div className="history-count">
          <History size={17} />
          {projects.length} projects
        </div>
      </div>

      {sortedProjects.length === 0 ? (
        <EmptyState
          icon={History}
          title={t.noProjects}
          description={t.noProjectsText}
          action={t.createFirst}
          onAction={() => setPage("create")}
        />
      ) : (
        <div className="history-panel">
          <div className="history-panel-heading">
            <h2>Recent activity</h2>
            <span>{sortedProjects.length} items</span>
          </div>

          <div className="history-list">
            {sortedProjects.map((project) => (
              <div className="history-item" key={project.id}>
                <div className="history-item-icon">
                  <Film size={19} />
                </div>

                <div className="history-item-content">
                  <strong>{project.name}</strong>
                  <span>
                    {formatDate(project.createdAt)}
                    {" · "}
                    {project.clipCount || 0} clips
                  </span>
                </div>

                <StatusBadge
                  status={project.status || "draft"}
                  t={t}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SettingsPage({
  settings,
  setSettings,
  language,
  setLanguage,
  t,
  onReset
}) {
  const updateSetting = (key, value) => {
    setSettings((current) => ({
      ...current,
      [key]: value
    }));
  };

  return (
    <div className="page-content settings-page">
      <div className="page-intro">
        <div>
          <div className="page-eyebrow">PREFERENCES / 04</div>
          <h1>{t.settings}</h1>
          <p>Customize your VEXORA AI workspace.</p>
        </div>
      </div>

      <div className="settings-layout">
        <section className="settings-panel">
          <div className="settings-panel-heading">
            <div className="settings-heading-icon">
              <Globe size={20} />
            </div>

            <div>
              <h2>{t.language}</h2>
              <p>Choose your preferred interface language.</p>
            </div>
          </div>

          <div className="settings-field">
            <label>{t.language}</label>

            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              <option value="uk">Українська</option>
              <option value="ru">Русский</option>
              <option value="en">English</option>
            </select>
          </div>
        </section>

        <section className="settings-panel">
          <div className="settings-panel-heading">
            <div className="settings-heading-icon">
              <Monitor size={20} />
            </div>

            <div>
              <h2>{t.appearance}</h2>
              <p>Control the appearance of your workspace.</p>
            </div>
          </div>

          <Toggle
            checked={settings.theme === "dark"}
            onChange={(value) =>
              updateSetting("theme", value ? "dark" : "light")
            }
            label={t.darkMode}
            description="Use the dark VEXORA interface."
          />
        </section>

        <section className="settings-panel">
          <div className="settings-panel-heading">
            <div className="settings-heading-icon">
              <Clapperboard size={20} />
            </div>

            <div>
              <h2>Default export settings</h2>
              <p>These settings will be used for new projects.</p>
            </div>
          </div>

          <div className="settings-field">
            <label>{t.quality}</label>

            <select
              value={settings.quality}
              onChange={(event) =>
                updateSetting("quality", event.target.value)
              }
            >
              <option value="360p">360p</option>
              <option value="720p">720p</option>
              <option value="1080p">1080p</option>
            </select>
          </div>

          <div className="settings-field">
            <label>{t.format}</label>

            <select
              value={settings.format}
              onChange={(event) =>
                updateSetting("format", event.target.value)
              }
            >
              <option value="9:16">9:16</option>
              <option value="16:9">16:9</option>
              <option value="1:1">1:1</option>
            </select>
          </div>

          <div className="settings-field">
            <label>{t.duration}</label>

            <select
              value={settings.duration}
              onChange={(event) =>
                updateSetting("duration", Number(event.target.value))
              }
            >
              <option value={15}>15 seconds</option>
              <option value={30}>30 seconds</option>
              <option value={45}>45 seconds</option>
              <option value={60}>60 seconds</option>
              <option value={90}>90 seconds</option>
              <option value={120}>120 seconds</option>
              <option value={180}>180 seconds</option>
            </select>
          </div>
        </section>

        <section className="settings-panel">
          <div className="settings-panel-heading">
            <div className="settings-heading-icon">
              <Shield size={20} />
            </div>

            <div>
              <h2>{t.account}</h2>
              <p>Local workspace information.</p>
            </div>
          </div>

          <div className="account-info-row">
            <span>{t.freePlan}</span>
            <strong>FREE</strong>
          </div>

          <div className="account-info-row">
            <span>{t.version}</span>
            <strong>{APP_VERSION}</strong>
          </div>

          <div className="account-info-row">
            <span>Data storage</span>
            <strong>Browser localStorage</strong>
          </div>

          <SecondaryButton
            icon={Trash2}
            onClick={onReset}
            className="reset-settings-button"
          >
            Reset settings
          </SecondaryButton>
        </section>
      </div>
    </div>
  );
}

function Toast({ message, type = "info", onClose }) {
  if (!message) return null;

  const Icon = type === "success"
    ? CheckCircle2
    : type === "error"
      ? Info
      : Bell;

  return (
    <div className={`toast toast-${type}`}>
      <Icon size={19} />
      <span>{message}</span>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}

function Modal({
  title,
  description,
  onClose,
  children
}) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-heading">
          <div>
            <h2>{title}</h2>
            {description && <p>{description}</p>}
          </div>

          <IconButton
            icon={X}
            label="Close"
            onClick={onClose}
          />
        </div>

        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("dashboard");

  const [projects, setProjects] = useState(() =>
    readStorage(STORAGE_KEY, [])
  );

  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...readStorage(SETTINGS_KEY, {})
  }));

  const [language, setLanguage] = useState(
    () => readStorage(SETTINGS_KEY, DEFAULT_SETTINGS).language || "uk"
  );

  const [selectedFile, setSelectedFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [toast, setToast] = useState(null);
  const [modal, setModal] = useState(null);

  const t = TRANSLATIONS[language] || TRANSLATIONS.uk;

  useEffect(() => {
    saveStorage(STORAGE_KEY, projects);
  }, [projects]);

  useEffect(() => {
    saveStorage(SETTINGS_KEY, {
      ...settings,
      language
    });
  }, [settings, language]);

  useEffect(() => {
    if (!toast) return undefined;

    const timer = setTimeout(() => {
      setToast(null);
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    return () => {
      if (videoUrl && videoUrl.startsWith("blob:")) {
        URL.revokeObjectURL(videoUrl);
      }
    };
  }, [videoUrl]);

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
  }, [settings.theme]);

  const showToast = useCallback((message, type = "info") => {
    setToast({ message, type });
  }, []);

  const handleGenerate = useCallback(({ selectedFile: file, videoUrl: source, settings: config }) => {
    if (!file && !source) {
      showToast(t.selectVideo, "error");
      return;
    }

    const newProject = {
      id: crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: file?.name
        ? file.name.replace(/\.[^/.]+$/, "")
        : "External video project",
      createdAt: new Date().toISOString(),
      clipCount: config.clipCount,
      duration: `${String(Math.floor(config.duration / 60)).padStart(2, "0")}:${String(config.duration % 60).padStart(2, "0")}`,
      format: config.format,
      quality: config.quality,
      status: "draft",
      sourceType: file ? "upload" : "link",
      sourceName: file?.name || source
    };

    setProjects((current) => [
      newProject,
      ...current
    ]);

    setModal({
      title: t.backendNotice,
      description: t.backendText,
      project: newProject
    });
  }, [showToast, t]);

  const deleteProject = useCallback((projectId) => {
    setProjects((current) =>
      current.filter((project) => project.id !== projectId)
    );

    showToast("Project deleted.", "success");
  }, [showToast]);

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    setLanguage(DEFAULT_SETTINGS.language);
    showToast("Settings restored.", "success");
  };

  const renderPage = () => {
    switch (page) {
      case "create":
        return (
          <CreatePage
            t={t}
            settings={settings}
            setSettings={setSettings}
            selectedFile={selectedFile}
            setSelectedFile={setSelectedFile}
            videoUrl={videoUrl}
            setVideoUrl={setVideoUrl}
            onGenerate={handleGenerate}
            projects={projects}
          />
        );

      case "projects":
        return (
          <ProjectsPage
            projects={projects}
            setPage={setPage}
            deleteProject={deleteProject}
            t={t}
          />
        );

      case "history":
        return (
          <HistoryPage
            projects={projects}
            setPage={setPage}
            t={t}
          />
        );

      case "settings":
        return (
          <SettingsPage
            settings={settings}
            setSettings={setSettings}
            language={language}
            setLanguage={setLanguage}
            t={t}
            onReset={resetSettings}
          />
        );

      default:
        return (
          <DashboardPage
            projects={projects}
            setPage={setPage}
            t={t}
          />
        );
    }
  };

  return (
    <div className={`app-shell ${settings.theme === "light" ? "light-theme" : ""}`}>
      <Sidebar
        page={page}
        setPage={setPage}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        t={t}
        projectsCount={projects.length}
      />

      <div className="main-shell">
        <Topbar
          page={page}
          setMobileOpen={setMobileOpen}
          language={language}
          setLanguage={setLanguage}
          t={t}
        />

        <main className="main-content" key={page}>
          {renderPage()}
        </main>

        <footer className="app-footer">
          <span>© {new Date().getFullYear()} VEXORA AI</span>
          <span>BUILT FOR CREATORS</span>
          <span>v{APP_VERSION}</span>
        </footer>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {modal && (
        <Modal
          title={modal.title}
          description={modal.description}
          onClose={() => setModal(null)}
        >
          <div className="modal-notice">
            <div className="modal-notice-icon">
              <Info size={23} />
            </div>

            <p>
              Проєкт <strong>{modal.project?.name}</strong> збережено в історії.
              Фактичне створення відеокліпів потребує підключення сервера обробки.
            </p>
          </div>

          <div className="modal-actions">
            <SecondaryButton onClick={() => setModal(null)}>
              {t.close}
            </SecondaryButton>

            <PrimaryButton
              icon={FolderOpen}
              onClick={() => {
                setModal(null);
                setPage("projects");
              }}
            >
              {t.projects}
            </PrimaryButton>
          </div>
        </Modal>
      )}
    </div>
  );
}
