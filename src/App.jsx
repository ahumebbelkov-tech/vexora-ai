
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity, AlertCircle, ArrowDownToLine, ArrowLeft, ArrowRight,
  AudioLines, Bell, Check, CheckCircle2, ChevronDown, ChevronRight,
  CircleHelp, Clapperboard, Clock3, Cloud, Code2, Command,
  Crown, Download, Film, FileVideo, Folder, FolderOpen, Globe2,
  HardDrive, History, Home, Languages, LayoutDashboard, Link2,
  ListVideo, Lock, LogOut, Menu, Monitor, Moon, MoreHorizontal,
  Play, Plus, Scissors, Search, Settings, ShieldCheck, SlidersHorizontal,
  Sparkles, Subtitles, Trash2, Upload, Video, WandSparkles, X,
  Zap
} from "lucide-react";

const STORAGE_KEY = "vexora_projects_v2";
const SETTINGS_KEY = "vexora_settings_v2";

const translations = {
  UA: {
    home: "Головна",
    create: "Створити кліпи",
    projects: "Мої проєкти",
    history: "Історія",
    settings: "Налаштування",
    admin: "Адмінпанель",
    welcome: "Твоя відеостудія нового покоління",
    headline: "Довгі відео. Короткі хіти.",
    description: "Підготуй відео до створення кліпів. VEXORA AI стане твоїм робочим простором для Shorts, Reels і TikTok.",
    start: "Створити кліпи",
    total: "Усього проєктів",
    completed: "Завершено",
    storage: "Сховище",
    system: "Система",
    ready: "Готова",
    recent: "Останні проєкти",
    seeAll: "Усі проєкти",
    noProjects: "Тут поки порожньо",
    noProjectsDesc: "Створи перший проєкт, щоб він з'явився тут.",
    newProject: "Новий проєкт",
    source: "Джерело відео",
    upload: "Завантажити відео",
    drag: "Перетягни файл сюди або натисни для вибору",
    formats: "MP4, MOV, WEBM та інші підтримувані браузером формати",
    or: "або",
    url: "Посилання на відео",
    urlPlaceholder: "Встав посилання на відео...",
    settingsTitle: "Параметри кліпів",
    duration: "Тривалість кліпу",
    count: "Кількість кліпів",
    aspect: "Формат відео",
    quality: "Якість",
    subtitles: "Субтитри",
    subtitleStyle: "Стиль субтитрів",
    music: "Фонова музика",
    face: "Відстеження обличчя",
    transitions: "Переходи",
    smart: "Розумний вибір моментів",
    preview: "Попередній перегляд",
    save: "Зберегти проєкт",
    process: "Почати AI-обробку",
    processingUnavailable: "AI-обробка ще не підключена",
    processingInfo: "Інтерфейс готовий. Для справжньої нарізки потрібно підключити сервіс обробки відео.",
    selected: "Вибраний файл",
    remove: "Видалити",
    search: "Пошук проєктів...",
    language: "Мова інтерфейсу",
    appearance: "Оформлення",
    dark: "Темна тема",
    local: "Локальне сховище",
    privacy: "Конфіденційність",
    about: "Про VEXORA AI",
    version: "Версія",
    adminInfo: "Адмінпанель буде доступна після налаштування серверної авторизації.",
    backend: "Сервер",
    connected: "Підключений",
    notConnected: "AI не підключено",
    deleteConfirm: "Видалити цей проєкт?",
    saved: "Проєкт збережено",
    deleted: "Проєкт видалено",
    noFile: "Спочатку вибери відеофайл",
    invalidUrl: "Введи коректне посилання",
    projectName: "Назва проєкту",
    cancel: "Скасувати",
    close: "Закрити",
    all: "Усі",
    clips: "Кліпи",
    original: "Оригінал",
    portrait: "Вертикальний",
    landscape: "Горизонтальний",
    square: "Квадратний",
    auto: "Автоматично",
    enabled: "Увімкнено",
    disabled: "Вимкнено",
    subtitleNone: "Без субтитрів",
    subtitleModern: "Modern",
    subtitleMinimal: "Minimal",
    subtitleBold: "Bold",
    footer: "Створено для нового покоління відеоконтенту"
  },
  EN: {
    home: "Home",
    create: "Create clips",
    projects: "My projects",
    history: "History",
    settings: "Settings",
    admin: "Admin panel",
    welcome: "Your next-generation video studio",
    headline: "Long videos. Short hits.",
    description: "Prepare your video for clipping. VEXORA AI is your workspace for Shorts, Reels and TikTok.",
    start: "Create clips",
    total: "Total projects",
    completed: "Completed",
    storage: "Storage",
    system: "System",
    ready: "Ready",
    recent: "Recent projects",
    seeAll: "All projects",
    noProjects: "Nothing here yet",
    noProjectsDesc: "Create your first project to see it here.",
    newProject: "New project",
    source: "Video source",
    upload: "Upload video",
    drag: "Drop a file here or tap to browse",
    formats: "MP4, MOV, WEBM and other browser-supported formats",
    or: "or",
    url: "Video URL",
    urlPlaceholder: "Paste a video URL...",
    settingsTitle: "Clip settings",
    duration: "Clip duration",
    count: "Number of clips",
    aspect: "Video format",
    quality: "Quality",
    subtitles: "Subtitles",
    subtitleStyle: "Subtitle style",
    music: "Background music",
    face: "Face tracking",
    transitions: "Transitions",
    smart: "Smart moment selection",
    preview: "Preview",
    save: "Save project",
    process: "Start AI processing",
    processingUnavailable: "AI processing is not connected yet",
    processingInfo: "The interface is ready. Real clipping requires a video processing service.",
    selected: "Selected file",
    remove: "Remove",
    search: "Search projects...",
    language: "Interface language",
    appearance: "Appearance",
    dark: "Dark theme",
    local: "Local storage",
    privacy: "Privacy",
    about: "About VEXORA AI",
    version: "Version",
    adminInfo: "The admin panel will be available after server-side authentication is configured.",
    backend: "Server",
    connected: "Connected",
    notConnected: "AI not connected",
    deleteConfirm: "Delete this project?",
    saved: "Project saved",
    deleted: "Project deleted",
    noFile: "Select a video file first",
    invalidUrl: "Enter a valid URL",
    projectName: "Project name",
    cancel: "Cancel",
    close: "Close",
    all: "All",
    clips: "Clips",
    original: "Original",
    portrait: "Portrait",
    landscape: "Landscape",
    square: "Square",
    auto: "Automatic",
    enabled: "Enabled",
    disabled: "Disabled",
    subtitleNone: "No subtitles",
    subtitleModern: "Modern",
    subtitleMinimal: "Minimal",
    subtitleBold: "Bold",
    footer: "Built for the next generation of video content"
  },
  RU: {
    home: "Главная",
    create: "Создать клипы",
    projects: "Мои проекты",
    history: "История",
    settings: "Настройки",
    admin: "Админпанель",
    welcome: "Твоя видеостудия нового поколения",
    headline: "Длинные видео. Короткие хиты.",
    description: "Подготовь видео для нарезки. VEXORA AI станет твоим рабочим пространством для Shorts, Reels и TikTok.",
    start: "Создать клипы",
    total: "Всего проектов",
    completed: "Завершено",
    storage: "Хранилище",
    system: "Система",
    ready: "Готова",
    recent: "Последние проекты",
    seeAll: "Все проекты",
    noProjects: "Пока здесь пусто",
    noProjectsDesc: "Создай первый проект, чтобы он появился здесь.",
    newProject: "Новый проект",
    source: "Источник видео",
    upload: "Загрузить видео",
    drag: "Перетащи файл сюда или нажми для выбора",
    formats: "MP4, MOV, WEBM и другие форматы браузера",
    or: "или",
    url: "Ссылка на видео",
    urlPlaceholder: "Вставь ссылку на видео...",
    settingsTitle: "Параметры клипов",
    duration: "Длительность клипа",
    count: "Количество клипов",
    aspect: "Формат видео",
    quality: "Качество",
    subtitles: "Субтитры",
    subtitleStyle: "Стиль субтитров",
    music: "Фоновая музыка",
    face: "Отслеживание лица",
    transitions: "Переходы",
    smart: "Умный выбор моментов",
    preview: "Предпросмотр",
    save: "Сохранить проект",
    process: "Начать AI-обработку",
    processingUnavailable: "AI-обработка пока не подключена",
    processingInfo: "Интерфейс готов. Для настоящей нарезки нужен сервис обработки видео.",
    selected: "Выбранный файл",
    remove: "Удалить",
    search: "Поиск проектов...",
    language: "Язык интерфейса",
    appearance: "Оформление",
    dark: "Тёмная тема",
    local: "Локальное хранилище",
    privacy: "Конфиденциальность",
    about: "О VEXORA AI",
    version: "Версия",
    adminInfo: "Админпанель будет доступна после настройки серверной авторизации.",
    backend: "Сервер",
    connected: "Подключён",
    notConnected: "AI не подключён",
    deleteConfirm: "Удалить этот проект?",
    saved: "Проект сохранён",
    deleted: "Проект удалён",
    noFile: "Сначала выбери видеофайл",
    invalidUrl: "Введи корректную ссылку",
    projectName: "Название проекта",
    cancel: "Отмена",
    close: "Закрыть",
    all: "Все",
    clips: "Клипы",
    original: "Оригинал",
    portrait: "Вертикальный",
    landscape: "Горизонтальный",
    square: "Квадратный",
    auto: "Автоматически",
    enabled: "Включено",
    disabled: "Выключено",
    subtitleNone: "Без субтитров",
    subtitleModern: "Modern",
    subtitleMinimal: "Minimal",
    subtitleBold: "Bold",
    footer: "Создано для нового поколения видеоконтента"
  }
};

const navigation = [
  { id: "home", icon: Home },
  { id: "create", icon: WandSparkles },
  { id: "projects", icon: FolderOpen },
  { id: "history", icon: History },
  { id: "settings", icon: Settings },
  { id: "admin", icon: ShieldCheck }
];

const defaultSettings = {
  duration: 45,
  count: 5,
  aspect: "9:16",
  quality: "1080p",
  subtitles: true,
  subtitleStyle: "Modern",
  music: false,
  faceTracking: true,
  transitions: true,
  smartMoments: true
};

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function makeId() {
  return globalThis.crypto?.randomUUID?.() ||
    `vx-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function formatDate(value) {
  try {
    return new Intl.DateTimeFormat("uk-UA", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }).format(new Date(value));
  } catch {
    return "";
  }
}

function IconBox({ icon: Icon, color = "violet" }) {
  return (
    <div className={`icon-box ${color}`}>
      <Icon size={20} strokeWidth={1.8} />
    </div>
  );
}

function SectionTitle({ eyebrow, title, description, action }) {
  return (
    <div className="page-header">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1 className="page-title">{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      className={`switch ${checked ? "active" : ""}`}
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
    />
  );
}

function App() {
  const [page, setPage] = useState("home");
  const [language, setLanguage] = useState(
    () => readStorage(SETTINGS_KEY, {}).language || "UA"
  );
  const [projects, setProjects] = useState(
    () => readStorage(STORAGE_KEY, [])
  );
  const [settings, setSettings] = useState(
    () => ({ ...defaultSettings, ...readStorage(SETTINGS_KEY, {}) })
  );
  const [file, setFile] = useState(null);
  const [fileUrl, setFileUrl] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [projectName, setProjectName] = useState("");
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState("");
  const [modal, setModal] = useState(null);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef(null);

  const t = translations[language] || translations.UA;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ ...settings, language })
    );
  }, [settings, language]);

  useEffect(() => {
    return () => {
      if (fileUrl) URL.revokeObjectURL(fileUrl);
    };
  }, [fileUrl]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const completedCount = projects.filter(
    project => project.status === "completed"
  ).length;

  const filteredProjects = useMemo(() => {
    return projects.filter(project =>
      project.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [projects, search]);

  function notify(message) {
    setToast(message);
  }

  function changePage(nextPage) {
    setPage(nextPage);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateSetting(key, value) {
    setSettings(previous => ({ ...previous, [key]: value }));
  }

  function selectFile(selectedFile) {
    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("video/")) {
      notify("Вибери відеофайл, а не інший тип файлу.");
      return;
    }

    if (fileUrl) URL.revokeObjectURL(fileUrl);

    const nextUrl = URL.createObjectURL(selectedFile);
    setFile(selectedFile);
    setFileUrl(nextUrl);

    if (!projectName) {
      setProjectName(
        selectedFile.name.replace(/\.[^/.]+$/, "")
      );
    }
  }

  function clearFile() {
    if (fileUrl) URL.revokeObjectURL(fileUrl);
    setFile(null);
    setFileUrl("");
    if (fileInput.current) fileInput.current.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);
    selectFile(event.dataTransfer.files?.[0]);
  }

  function saveProject() {
    if (!file && !sourceUrl.trim()) {
      notify(t.noFile);
      return;
    }

    if (sourceUrl.trim()) {
      try {
        const parsed = new URL(sourceUrl.trim());
        if (!["http:", "https:"].includes(parsed.protocol)) {
          throw new Error("Invalid protocol");
        }
      } catch {
        notify(t.invalidUrl);
        return;
      }
    }

    const project = {
      id: makeId(),
      name: projectName.trim() ||
        file?.name ||
        "VEXORA project",
      fileName: file?.name || "",
      sourceUrl: sourceUrl.trim(),
      size: file ? file.size : 0,
      createdAt: new Date().toISOString(),
      status: "draft",
      settings: { ...settings }
    };

    setProjects(previous => [project, ...previous]);
    notify(t.saved);
    changePage("projects");
  }

  function deleteProject(id) {
    setProjects(previous => previous.filter(project => project.id !== id));
    setModal(null);
    notify(t.deleted);
  }

  function startProcessing() {
    if (!file && !sourceUrl.trim()) {
      notify(t.noFile);
      return;
    }
    setModal({
      title: t.processingUnavailable,
      message: t.processingInfo
    });
  }

  function openProject(project) {
    setProjectName(project.name);
    setSourceUrl(project.sourceUrl || "");
    setSettings({ ...defaultSettings, ...project.settings });
    setPage("create");
  }

  function NavButton({ item }) {
    const Icon = item.icon;
    return (
      <button
        type="button"
        className={`nav-item ${page === item.id ? "active" : ""}`}
        onClick={() => changePage(item.id)}
      >
        <Icon size={19} />
        <span>{t[item.id]}</span>
        {item.id === "create" && <span className="nav-new">NEW</span>}
      </button>
    );
  }

  function Sidebar() {
    return (
      <>
        {mobileMenu && (
          <button
            className="mobile-backdrop"
            aria-label="Close menu"
            onClick={() => setMobileMenu(false)}
          />
        )}
        <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
          <div className="sidebar-header">
            <div className="logo">
              <Sparkles size={22} />
            </div>
            <div>
              <div className="brand-name">VEXORA<span> AI</span></div>
              <div className="brand-subtitle">VIDEO INTELLIGENCE</div>
            </div>
            <button
              className="sidebar-close"
              onClick={() => setMobileMenu(false)}
              aria-label="Close navigation"
            >
              <X size={19} />
            </button>
          </div>

          <div className="sidebar-section">WORKSPACE</div>
          <nav>
            {navigation.slice(0, 4).map(item => (
              <NavButton key={item.id} item={item} />
            ))}
          </nav>

          <div className="sidebar-section">PREFERENCES</div>
          <nav>
            {navigation.slice(4).map(item => (
              <NavButton key={item.id} item={item} />
            ))}
          </nav>

          <div className="sidebar-bottom">
            <div className="sidebar-plan">
              <div className="plan-icon"><Zap size={17} /></div>
              <div>
                <strong>VEXORA STUDIO</strong>
                <span>Free workspace</span>
              </div>
            </div>
            <div className="sidebar-user">
              <div className="user-avatar">V</div>
              <div className="user-details">
                <strong>Local workspace</strong>
                <span>Personal account</span>
              </div>
              <MoreHorizontal size={18} />
            </div>
          </div>
        </aside>
      </>
    );
  }

  function Topbar() {
    return (
      <header className="topbar">
        <div className="topbar-left">
          <button
            className="icon-button mobile-menu-button"
            onClick={() => setMobileMenu(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <div className="breadcrumb">
            <span>VEXORA</span>
            <ChevronRight size={15} />
            <strong>{t[page]}</strong>
          </div>
        </div>
        <div className="topbar-right">
          <div className="system-indicator">
            <span className="online-dot" />
            <span>{t.ready}</span>
          </div>
          <div className="language-control">
            <Languages size={17} />
            <select
              value={language}
              onChange={event => setLanguage(event.target.value)}
              aria-label={t.language}
            >
              <option value="UA">UA</option>
              <option value="EN">EN</option>
              <option value="RU">RU</option>
            </select>
            <ChevronDown size={14} />
          </div>
          <button
            className="icon-button notification-button"
            onClick={() => notify("Нових сповіщень немає")}
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>
        </div>
      </header>
    );
  }

  function Dashboard() {
    return (
      <>
        <section className="hero">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={13} /> {t.welcome}
            </div>
            <h1>{t.headline}</h1>
            <p>{t.description}</p>
            <div className="hero-actions">
              <button
                className="btn primary-button"
                onClick={() => changePage("create")}
              >
                <WandSparkles size={18} />
                {t.start}
                <ArrowRight size={17} />
              </button>
              <span className="hero-note">
                <ShieldCheck size={14} /> Local-first workspace
              </span>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-core">
              <Clapperboard size={54} strokeWidth={1.2} />
              <Sparkles className="hero-sparkle" size={22} />
            </div>
            <div className="hero-floating floating-one"><Scissors size={19} /></div>
            <div className="hero-floating floating-two"><Film size={20} /></div>
            <div className="hero-floating floating-three"><Zap size={19} /></div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <IconBox icon={FolderOpen} />
            <span className="stat-label">{t.total}</span>
            <strong className="stat-value">{projects.length}</strong>
            <span className="stat-caption">Saved in this browser</span>
          </div>
          <div className="stat-card">
            <IconBox icon={Video} color="cyan" />
            <span className="stat-label">{t.completed}</span>
            <strong className="stat-value">{completedCount}</strong>
            <span className="stat-caption">Finished projects</span>
          </div>
          <div className="stat-card">
            <IconBox icon={HardDrive} color="green" />
            <span className="stat-label">{t.storage}</span>
            <strong className="stat-value">Local</strong>
            <span className="stat-caption">Browser storage</span>
          </div>
          <div className="stat-card">
            <IconBox icon={Activity} color="yellow" />
            <span className="stat-label">{t.system}</span>
            <strong className="stat-value">{t.ready}</strong>
            <span className="stat-caption">Web interface online</span>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>{t.recent}</h2>
              <p>Continue working on your video projects</p>
            </div>
            <button className="btn btn-secondary" onClick={() => changePage("projects")}>
              {t.seeAll} <ArrowRight size={15} />
            </button>
          </div>
          {projects.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="projects-grid">
              {projects.slice(0, 3).map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </section>

        <section className="status-panel">
          <div className="status-panel-icon"><Activity size={21} /></div>
          <div className="status-panel-content">
            <strong>VEXORA SYSTEM STATUS</strong>
            <p>Frontend is online. Video processing service is not connected yet.</p>
          </div>
          <span className="badge warning">AI pending</span>
        </section>
      </>
    );
  }

  function EmptyState() {
    return (
      <div className="empty-state">
        <div className="empty-icon"><FolderOpen size={30} /></div>
        <h3>{t.noProjects}</h3>
        <p>{t.noProjectsDesc}</p>
        <button className="btn btn-secondary" onClick={() => changePage("create")}>
          <Plus size={16} /> {t.newProject}
        </button>
      </div>
    );
  }

  function ProjectCard({ project }) {
    return (
      <article className="project-card">
        <div className="project-thumbnail">
          <div className="thumbnail-art">
            <Film size={35} />
            <span>VEXORA</span>
          </div>
          <span className="project-status">{project.status === "completed" ? "COMPLETED" : "DRAFT"}</span>
        </div>
        <div className="project-info">
          <h3>{project.name}</h3>
          <div className="project-meta">
            <span><Clock3 size={13} /> {formatDate(project.createdAt)}</span>
            <span>{project.settings?.aspect || "9:16"}</span>
          </div>
          <div className="project-actions">
            <button className="btn btn-secondary" onClick={() => openProject(project)}>
              Open <ArrowRight size={14} />
            </button>
            <button
              className="icon-button"
              aria-label="Delete project"
              onClick={() => setModal({
                title: t.deleteConfirm,
                message: project.name,
                confirm: () => deleteProject(project.id)
              })}
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </article>
    );
  }

  function CreatePage() {
    return (
      <>
        <SectionTitle
          eyebrow="VIDEO WORKSPACE"
          title={t.create}
          description="Prepare your source and configure your future clips."
        />

        <div className="editor-layout">
          <div className="editor-main">
            <section className="card editor-card">
              <div className="card-heading">
                <div>
                  <span className="step-number">01</span>
                  <h2>{t.source}</h2>
                </div>
                <span className="badge">SOURCE</span>
              </div>

              <div
                className={`upload-zone ${dragging ? "drag-active" : ""}`}
                onClick={() => fileInput.current?.click()}
                onDragOver={event => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                role="button"
                tabIndex={0}
                onKeyDown={event => {
                  if (event.key === "Enter" || event.key === " ") {
                    fileInput.current?.click();
                  }
                }}
              >
                <input
                  ref={fileInput}
                  type="file"
                  accept="video/*"
                  hidden
                  onChange={event => selectFile(event.target.files?.[0])}
                />
                <div className="upload-icon"><Upload size={28} /></div>
                <strong>{t.drag}</strong>
                <p>{t.formats}</p>
                <span className="upload-button"><Plus size={15} /> {t.upload}</span>
              </div>

              {file && (
                <div className="selected-file">
                  <div className="selected-file-icon"><FileVideo size={22} /></div>
                  <div className="selected-file-info">
                    <strong>{file.name}</strong>
                    <span>{(file.size / (1024 * 1024)).toFixed(1)} MB</span>
                  </div>
                  <button className="icon-button" onClick={clearFile} aria-label={t.remove}>
                    <X size={17} />
                  </button>
                </div>
              )}

              <div className="or-divider"><span>{t.or}</span></div>

              <label className="field-label" htmlFor="video-url">{t.url}</label>
              <div className="url-input">
                <Link2 size={18} />
                <input
                  id="video-url"
                  type="url"
                  value={sourceUrl}
                  onChange={event => setSourceUrl(event.target.value)}
                  placeholder={t.urlPlaceholder}
                />
                {sourceUrl && (
                  <button className="icon-button" onClick={() => setSourceUrl("")}>
                    <X size={15} />
                  </button>
                )}
              </div>
              <p className="field-description">
                External link input is saved with the project. Downloading and importing external videos is not connected yet.
              </p>
            </section>

            {fileUrl && (
              <section className="card preview-card">
                <div className="card-heading">
                  <div>
                    <span className="step-number">02</span>
                    <h2>{t.preview}</h2>
                  </div>
                  <span className="badge success">LOCAL PREVIEW</span>
                </div>
                <div className="video-preview">
                  <video src={fileUrl} controls playsInline />
                </div>
                <div className="preview-file-name">
                  <FileVideo size={15} /> {file?.name}
                </div>
              </section>
            )}

            <section className="card">
              <div className="card-heading">
                <div>
                  <span className="step-number">03</span>
                  <h2>{t.settingsTitle}</h2>
                </div>
                <SlidersHorizontal size={19} />
              </div>

              <div className="form-group">
                <label htmlFor="project-name">{t.projectName}</label>
                <input
                  id="project-name"
                  value={projectName}
                  onChange={event => setProjectName(event.target.value)}
                  placeholder="My VEXORA project"
                />
              </div>

              <div className="settings-grid">
                <div className="form-group">
                  <label htmlFor="duration">{t.duration}</label>
                  <div className="range-value">{settings.duration} sec</div>
                  <input
                    id="duration"
                    type="range"
                    min="15"
                    max="180"
                    step="5"
                    value={settings.duration}
                    onChange={event => updateSetting("duration", Number(event.target.value))}
                  />
                  <div className="range-labels"><span>15 sec</span><span>180 sec</span></div>
                </div>

                <div className="form-group">
                  <label htmlFor="count">{t.count}</label>
                  <div className="range-value">{settings.count} clips</div>
                  <input
                    id="count"
                    type="range"
                    min="1"
                    max="30"
                    value={settings.count}
                    onChange={event => updateSetting("count", Number(event.target.value))}
                  />
                  <div className="range-labels"><span>1</span><span>30</span></div>
                </div>
              </div>

              <div className="form-group">
                <label>{t.aspect}</label>
                <div className="format-grid">
                  {[
                    { value: "9:16", label: "9:16", sub: t.portrait },
                    { value: "16:9", label: "16:9", sub: t.landscape },
                    { value: "1:1", label: "1:1", sub: t.square }
                  ].map(option => (
                    <button
                      key={option.value}
                      className={`format-option ${settings.aspect === option.value ? "active" : ""}`}
                      onClick={() => updateSetting("aspect", option.value)}
                    >
                      <span className={`ratio-preview ratio-${option.value.replace(":", "-")}`} />
                      <strong>{option.label}</strong>
                      <small>{option.sub}</small>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="quality">{t.quality}</label>
                <select
                  id="quality"
                  value={settings.quality}
                  onChange={event => updateSetting("quality", event.target.value)}
                >
                  <option value="360p">360p</option>
                  <option value="720p">720p</option>
                  <option value="1080p">1080p</option>
                </select>
              </div>
            </section>
          </div>

          <aside className="editor-sidebar">
            <section className="card settings-card">
              <div className="card-heading">
                <div>
                  <h3>AI & SMART TOOLS</h3>
                  <p>Desired processing options</p>
                </div>
                <Sparkles size={19} />
              </div>

              <div className="settings-row">
                <div className="setting-copy">
                  <strong>{t.smart}</strong>
                  <span>Find interesting moments</span>
                </div>
                <Toggle checked={settings.smartMoments} onChange={value => updateSetting("smartMoments", value)} />
              </div>

              <div className="settings-row">
                <div className="setting-copy">
                  <strong>{t.subtitles}</strong>
                  <span>Automatic captions</span>
                </div>
                <Toggle checked={settings.subtitles} onChange={value => updateSetting("subtitles", value)} />
              </div>

              {settings.subtitles && (
                <div className="form-group compact-field">
                  <label htmlFor="subtitle-style">{t.subtitleStyle}</label>
                  <select
                    id="subtitle-style"
                    value={settings.subtitleStyle}
                    onChange={event => updateSetting("subtitleStyle", event.target.value)}
                  >
                    <option value="Modern">{t.subtitleModern}</option>
                    <option value="Minimal">{t.subtitleMinimal}</option>
                    <option value="Bold">{t.subtitleBold}</option>
                  </select>
                </div>
              )}

              <div className="settings-row">
                <div className="setting-copy">
                  <strong>{t.face}</strong>
                  <span>Smart subject framing</span>
                </div>
                <Toggle checked={settings.faceTracking} onChange={value => updateSetting("faceTracking", value)} />
              </div>

              <div className="settings-row">
                <div className="setting-copy">
                  <strong>{t.music}</strong>
                  <span>Quiet background music</span>
                </div>
                <Toggle checked={settings.music} onChange={value => updateSetting("music", value)} />
              </div>

              <div className="settings-row">
                <div className="setting-copy">
                  <strong>{t.transitions}</strong>
                  <span>Subtle visual transitions</span>
                </div>
                <Toggle checked={settings.transitions} onChange={value => updateSetting("transitions", value)} />
              </div>
            </section>

            <section className="card processing-card">
              <div className="processing-icon"><Sparkles size={22} /></div>
              <h3>AI PROCESSING</h3>
              <span className="badge warning">NOT CONNECTED</span>
              <p>{t.processingInfo}</p>
              <button className="btn primary-button block-button" onClick={startProcessing}>
                <WandSparkles size={17} /> {t.process}
              </button>
              <button className="btn btn-secondary block-button" onClick={saveProject}>
                <FolderOpen size={16} /> {t.save}
              </button>
            </section>
          </aside>
        </div>
      </>
    );
  }

  function ProjectsPage() {
    return (
      <>
        <SectionTitle
          eyebrow="YOUR LIBRARY"
          title={t.projects}
          description="Your saved video projects on this device."
          action={
            <button className="btn primary-button" onClick={() => changePage("create")}>
              <Plus size={17} /> {t.newProject}
            </button>
          }
        />
        <div className="library-toolbar">
          <div className="search-box">
            <Search size={17} />
            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder={t.search}
            />
          </div>
          <span className="library-count">{filteredProjects.length} projects</span>
        </div>
        {filteredProjects.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="projects-grid">
            {filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </>
    );
  }

  function HistoryPage() {
    return (
      <>
        <SectionTitle
          eyebrow="ACTIVITY"
          title={t.history}
          description="A timeline of your saved projects and workspace activity."
        />
        {projects.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="history-list">
            {projects.map(project => (
              <div className="history-item" key={project.id}>
                <div className="history-icon"><FileVideo size={19} /></div>
                <div className="history-main">
                  <strong>{project.name}</strong>
                  <span>{formatDate(project.createdAt)} · {project.status}</span>
                </div>
                <button className="btn btn-secondary" onClick={() => openProject(project)}>
                  Open <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </>
    );
  }

  function SettingsPage() {
    return (
      <>
        <SectionTitle
          eyebrow="PREFERENCES"
          title={t.settings}
          description="Manage your VEXORA workspace preferences."
        />
        <div className="settings-page-grid">
          <section className="card">
            <div className="card-heading">
              <div><h2>{t.appearance}</h2><p>Personalize your workspace</p></div>
              <Monitor size={20} />
            </div>
            <div className="settings-row">
              <div className="setting-copy">
                <strong>{t.dark}</strong>
                <span>Midnight Liquid Glass interface</span>
              </div>
              <span className="badge success">ACTIVE</span>
            </div>
            <div className="settings-row">
              <div className="setting-copy">
                <strong>{t.language}</strong>
                <span>Choose interface language</span>
              </div>
              <select
                className="small-select"
                value={language}
                onChange={event => setLanguage(event.target.value)}
              >
                <option value="UA">Українська</option>
                <option value="EN">English</option>
                <option value="RU">Русский</option>
              </select>
            </div>
          </section>

          <section className="card">
            <div className="card-heading">
              <div><h2>{t.privacy}</h2><p>How your current workspace stores data</p></div>
              <Lock size={20} />
            </div>
            <div className="settings-row">
              <div className="setting-copy">
                <strong>{t.local}</strong>
                <span>Project metadata is stored in this browser</span>
              </div>
              <span className="badge success">LOCAL</span>
            </div>
            <p className="field-description">
              Local browser storage is not cloud backup. Clearing browser data may remove saved projects.
            </p>
          </section>

          <section className="card">
            <div className="card-heading">
              <div><h2>{t.about}</h2><p>Product information</p></div>
              <Sparkles size={20} />
            </div>
            <div className="settings-row">
              <span>{t.version}</span>
              <strong>2.0.0</strong>
            </div>
            <div className="settings-row">
              <span>{t.backend}</span>
              <span className="badge success">{t.connected}</span>
            </div>
            <div className="settings-row">
              <span>Video AI engine</span>
              <span className="badge warning">{t.notConnected}</span>
            </div>
          </section>

          <section className="card danger-zone">
            <div className="card-heading">
              <div><h2>Workspace data</h2><p>Manage locally saved projects</p></div>
              <AlertCircle size={20} />
            </div>
            <button
              className="btn btn-danger"
              onClick={() => setModal({
                title: "Clear all local projects?",
                message: "This action cannot be undone.",
                confirm: () => {
                  setProjects([]);
                  setModal(null);
                  notify("Local projects cleared");
                }
              })}
            >
              <Trash2 size={16} /> Clear all projects
            </button>
          </section>
        </div>
      </>
    );
  }

  function AdminPage() {
    return (
      <>
        <SectionTitle
          eyebrow="CONTROL CENTER"
          title={t.admin}
          description="Administration and system management."
        />
        <section className="card admin-notice">
          <div className="admin-lock"><ShieldCheck size={34} /></div>
          <h2>Admin access is not configured</h2>
          <p>{t.adminInfo}</p>
          <div className="admin-checks">
            <div><CheckCircle2 size={17} /> Worker deployed</div>
            <div><CheckCircle2 size={17} /> API foundation available</div>
            <div><AlertCircle size={17} /> Server-side authentication pending</div>
            <div><AlertCircle size={17} /> Admin permissions pending</div>
          </div>
          <span className="badge warning">SETUP REQUIRED</span>
        </section>
      </>
    );
  }

  function Modal() {
    if (!modal) return null;
    return (
      <div className="modal-overlay" onMouseDown={event => {
        if (event.target === event.currentTarget) setModal(null);
      }}>
        <div className="modal">
          <button className="modal-close icon-button" onClick={() => setModal(null)}>
            <X size={18} />
          </button>
          <div className="modal-symbol"><Sparkles size={24} /></div>
          <h2>{modal.title}</h2>
          <p>{modal.message}</p>
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={() => setModal(null)}>
              {t.close}
            </button>
            {modal.confirm && (
              <button className="btn btn-danger" onClick={modal.confirm}>
                Confirm
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main">
        <Topbar />
        <div className="main-content">
          {page === "home" && <Dashboard />}
          {page === "create" && <CreatePage />}
          {page === "projects" && <ProjectsPage />}
          {page === "history" && <HistoryPage />}
          {page === "settings" && <SettingsPage />}
          {page === "admin" && <AdminPage />}
          <footer className="app-footer">
            <div className="footer-brand">
              <Sparkles size={15} /> VEXORA AI
            </div>
            <span>{t.footer}</span>
            <span>v2.0.0</span>
          </footer>
        </div>
      </main>

      {toast && (
        <div className="toast-container">
          <div className="toast">
            <CheckCircle2 size={18} />
            <span>{toast}</span>
            <button onClick={() => setToast("")}><X size={15} /></button>
          </div>
        </div>
      )}

      <Modal />
    </div>
  );
}

export default App;
