
import React, { useState, useRef, useEffect } from "react";
import {
  Sparkles, Video, Scissors, LayoutDashboard, FolderOpen,
  Settings, Shield, Upload, Link2, Play, Pause, Download,
  Clock, Languages, Menu, X, ChevronDown, ChevronRight,
  Check, CheckCircle2, AlertCircle, Zap, Crown, Film,
  Subtitles, Music2, Crop, Monitor, Smartphone, Search,
  Trash2, Plus, SlidersHorizontal, WandSparkles, History,
  Activity, Users, HardDrive, Cpu, Lock, Eye, EyeOff,
  ArrowUpRight, MoreHorizontal, FileVideo, RefreshCw,
  CircleHelp, ExternalLink, Sparkle, Image, Volume2,
  CircleCheck, LoaderCircle
} from "lucide-react";

const translations = {
  uk: {
    dashboard: "Головна",
    create: "Створити кліпи",
    projects: "Мої проєкти",
    history: "Історія",
    settings: "Налаштування",
    admin: "Адмінпанель",
    workspace: "РОБОЧИЙ ПРОСТІР",
    intelligence: "ШТУЧНИЙ ІНТЕЛЕКТ",
    greeting: "Перетворюй довгі відео",
    greetingAccent: "на короткі хіти.",
    description: "Завантаж відео. VEXORA AI допоможе знайти найцікавіші моменти та підготувати кліпи для соціальних мереж.",
    start: "Створити кліпи",
    recent: "Останні проєкти",
    viewAll: "Усі проєкти",
    noProjects: "Тут поки порожньо",
    noProjectsDesc: "Твої проєкти з'являться тут після створення.",
    uploadTitle: "Додай своє відео",
    uploadDesc: "Перетягни файл сюди або натисни для вибору",
    browse: "Вибрати файл",
    supported: "MP4, MOV, WEBM та інші підтримувані формати",
    or: "АБО",
    pasteLink: "Встав посилання на відео",
    linkPlaceholder: "https://youtube.com/...",
    analyze: "Налаштування кліпів",
    clipLength: "Довжина одного кліпу",
    clipCount: "Кількість кліпів",
    seconds: "секунд",
    clips: "кліпів",
    format: "Формат відео",
    quality: "Якість відео",
    subtitles: "Субтитри",
    subtitlesDesc: "Автоматичне розпізнавання мовлення",
    subtitleStyle: "Стиль субтитрів",
    music: "Фонова музика",
    musicDesc: "Тиха музика під голос",
    effects: "Відеоефекти",
    zoom: "Плавне наближення",
    transitions: "Плавні переходи",
    faceTracking: "Стеження за обличчям",
    language: "Мова інтерфейсу",
    processing: "AI-аналіз",
    findMoments: "Знайти найкращі моменти",
    processingDesc: "ШІ має проаналізувати зміст, емоції, реакції та завершеність думок.",
    createButton: "Почати створення кліпів",
    preview: "Попередній перегляд",
    download: "Завантажити",
    downloadAll: "Завантажити всі",
    edit: "Редагувати",
    delete: "Видалити",
    cancel: "Скасувати",
    save: "Зберегти",
    home: "На головну",
    projectsTitle: "Мої проєкти",
    settingsTitle: "Налаштування",
    adminTitle: "Адміністративна панель",
    adminLogin: "Вхід адміністратора",
    password: "Пароль",
    login: "Увійти",
    logout: "Вийти",
    protected: "Захищений розділ",
    protectedDesc: "Доступ дозволений лише адміністратору.",
    totalProjects: "Усього проєктів",
    completed: "Завершено",
    storage: "Сховище",
    system: "Система",
    comingSoon: "Буде підключено",
    notConnected: "Ще не підключено",
    localMode: "Локальний режим",
    uploadError: "Не вдалося відкрити цей файл.",
    invalidLink: "Перевір правильність посилання.",
    selectSource: "Спочатку додай відео або посилання.",
    backendNeeded: "Сервер обробки ще не підключено. Налаштування збережені, але AI-аналіз поки недоступний.",
    projectReady: "Проєкт додано до списку.",
    removeConfirm: "Видалити цей проєкт?",
    noFile: "Файл не вибрано",
    original: "Оригінальне відео",
    duration: "Тривалість",
    source: "Джерело",
    automatic: "Автоматично",
    bestMoments: "Найкращі моменти",
    about: "Про VEXORA AI",
    version: "Версія",
    privacy: "Конфіденційність",
    help: "Допомога",
    choose: "Обрати",
    custom: "Власні налаштування",
    all: "Усі",
    search: "Пошук проєктів...",
    emptyHistory: "Історія поки порожня",
    audio: "Аудіо",
    video: "Відео",
    general: "Загальні",
    account: "Акаунт",
    noAccount: "Робота без реєстрації",
    qualityDesc: "Вища якість потребує більше ресурсів.",
    maxSize: "Розмір файлу залежить від доступних можливостей.",
    working: "Інтерфейс готовий. Очікується підключення сервера."
  },

  en: {
    dashboard: "Dashboard",
    create: "Create clips",
    projects: "My projects",
    history: "History",
    settings: "Settings",
    admin: "Admin panel",
    workspace: "WORKSPACE",
    intelligence: "ARTIFICIAL INTELLIGENCE",
    greeting: "Turn long videos",
    greetingAccent: "into short hits.",
    description: "Upload a video. VEXORA AI will help find interesting moments and prepare clips for social media.",
    start: "Create clips",
    recent: "Recent projects",
    viewAll: "View all",
    noProjects: "Nothing here yet",
    noProjectsDesc: "Your projects will appear here.",
    uploadTitle: "Add your video",
    uploadDesc: "Drag a file here or click to browse",
    browse: "Choose file",
    supported: "MP4, MOV, WEBM and other supported formats",
    or: "OR",
    pasteLink: "Paste video link",
    linkPlaceholder: "https://youtube.com/...",
    analyze: "Clip settings",
    clipLength: "Clip duration",
    clipCount: "Number of clips",
    seconds: "seconds",
    clips: "clips",
    format: "Video format",
    quality: "Video quality",
    subtitles: "Subtitles",
    subtitlesDesc: "Automatic speech recognition",
    subtitleStyle: "Subtitle style",
    music: "Background music",
    musicDesc: "Quiet music under speech",
    effects: "Video effects",
    zoom: "Smooth zoom",
    transitions: "Smooth transitions",
    faceTracking: "Face tracking",
    language: "Interface language",
    processing: "AI analysis",
    findMoments: "Find the best moments",
    processingDesc: "AI should analyze content, emotions, reactions and complete sentences.",
    createButton: "Start creating clips",
    preview: "Preview",
    download: "Download",
    downloadAll: "Download all",
    edit: "Edit",
    delete: "Delete",
    cancel: "Cancel",
    save: "Save",
    home: "Home",
    projectsTitle: "My projects",
    settingsTitle: "Settings",
    adminTitle: "Admin panel",
    adminLogin: "Administrator login",
    password: "Password",
    login: "Log in",
    logout: "Log out",
    protected: "Protected section",
    protectedDesc: "Only the administrator is allowed access.",
    totalProjects: "Total projects",
    completed: "Completed",
    storage: "Storage",
    system: "System",
    comingSoon: "Coming soon",
    notConnected: "Not connected yet",
    localMode: "Local mode",
    uploadError: "Unable to open this file.",
    invalidLink: "Check the link.",
    selectSource: "Add a video or link first.",
    backendNeeded: "The processing server is not connected yet. Settings are saved, but AI analysis is unavailable.",
    projectReady: "Project added to the list.",
    removeConfirm: "Delete this project?",
    noFile: "No file selected",
    original: "Original video",
    duration: "Duration",
    source: "Source",
    automatic: "Automatic",
    bestMoments: "Best moments",
    about: "About VEXORA AI",
    version: "Version",
    privacy: "Privacy",
    help: "Help",
    choose: "Choose",
    custom: "Custom settings",
    all: "All",
    search: "Search projects...",
    emptyHistory: "History is empty",
    audio: "Audio",
    video: "Video",
    general: "General",
    account: "Account",
    noAccount: "No registration required",
    qualityDesc: "Higher quality requires more resources.",
    maxSize: "File size depends on available resources.",
    working: "Interface ready. Waiting for processing server."
  },

  ru: {
    dashboard: "Главная",
    create: "Создать клипы",
    projects: "Мои проекты",
    history: "История",
    settings: "Настройки",
    admin: "Админпанель",
    workspace: "РАБОЧЕЕ ПРОСТРАНСТВО",
    intelligence: "ИСКУССТВЕННЫЙ ИНТЕЛЛЕКТ",
    greeting: "Превращай длинные видео",
    greetingAccent: "в короткие хиты.",
    description: "Загрузи видео. VEXORA AI поможет найти интересные моменты и подготовить клипы для социальных сетей.",
    start: "Создать клипы",
    recent: "Последние проекты",
    viewAll: "Все проекты",
    noProjects: "Пока ничего нет",
    noProjectsDesc: "Твои проекты появятся здесь.",
    uploadTitle: "Добавь своё видео",
    uploadDesc: "Перетащи файл сюда или нажми для выбора",
    browse: "Выбрать файл",
    supported: "MP4, MOV, WEBM и другие форматы",
    or: "ИЛИ",
    pasteLink: "Вставь ссылку на видео",
    linkPlaceholder: "https://youtube.com/...",
    analyze: "Настройки клипов",
    clipLength: "Длительность клипа",
    clipCount: "Количество клипов",
    seconds: "секунд",
    clips: "клипов",
    format: "Формат видео",
    quality: "Качество видео",
    subtitles: "Субтитры",
    subtitlesDesc: "Автоматическое распознавание речи",
    subtitleStyle: "Стиль субтитров",
    music: "Фоновая музыка",
    musicDesc: "Тихая музыка под голос",
    effects: "Видеоэффекты",
    zoom: "Плавное приближение",
    transitions: "Плавные переходы",
    faceTracking: "Отслеживание лица",
    language: "Язык интерфейса",
    processing: "AI-анализ",
    findMoments: "Найти лучшие моменты",
    processingDesc: "ИИ должен анализировать содержание, эмоции, реакции и завершённость предложений.",
    createButton: "Начать создание клипов",
    preview: "Предпросмотр",
    download: "Скачать",
    downloadAll: "Скачать все",
    edit: "Изменить",
    delete: "Удалить",
    cancel: "Отмена",
    save: "Сохранить",
    home: "На главную",
    projectsTitle: "Мои проекты",
    settingsTitle: "Настройки",
    adminTitle: "Административная панель",
    adminLogin: "Вход администратора",
    password: "Пароль",
    login: "Войти",
    logout: "Выйти",
    protected: "Защищённый раздел",
    protectedDesc: "Доступ разрешён только администратору.",
    totalProjects: "Всего проектов",
    completed: "Завершено",
    storage: "Хранилище",
    system: "Система",
    comingSoon: "Скоро",
    notConnected: "Пока не подключено",
    localMode: "Локальный режим",
    uploadError: "Не удалось открыть этот файл.",
    invalidLink: "Проверь правильность ссылки.",
    selectSource: "Сначала добавь видео или ссылку.",
    backendNeeded: "Сервер обработки ещё не подключён. Настройки сохранены, но AI-анализ пока недоступен.",
    projectReady: "Проект добавлен в список.",
    removeConfirm: "Удалить этот проект?",
    noFile: "Файл не выбран",
    original: "Оригинальное видео",
    duration: "Длительность",
    source: "Источник",
    automatic: "Автоматически",
    bestMoments: "Лучшие моменты",
    about: "О VEXORA AI",
    version: "Версия",
    privacy: "Конфиденциальность",
    help: "Помощь",
    choose: "Выбрать",
    custom: "Свои настройки",
    all: "Все",
    search: "Поиск проектов...",
    emptyHistory: "История пока пуста",
    audio: "Аудио",
    video: "Видео",
    general: "Общие",
    account: "Аккаунт",
    noAccount: "Без регистрации",
    qualityDesc: "Высокое качество требует больше ресурсов.",
    maxSize: "Размер файла зависит от доступных ресурсов.",
    working: "Интерфейс готов. Ожидается подключение сервера."
  }
};

const navItems = [
  { id: "dashboard", icon: LayoutDashboard, key: "dashboard" },
  { id: "create", icon: Scissors, key: "create" },
  { id: "projects", icon: FolderOpen, key: "projects" },
  { id: "history", icon: History, key: "history" },
  { id: "settings", icon: Settings, key: "settings" }
];

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`toggle ${checked ? "active" : ""}`}
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  );
}

function SectionTitle({ icon: Icon, title, description }) {
  return (
    <div className="section-title">
      <div className="section-icon"><Icon size={19} /></div>
      <div>
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState("uk");
  const [page, setPage] = useState("dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [file, setFile] = useState(null);
  const [fileUrl, setFileUrl] = useState("");
  const [videoLink, setVideoLink] = useState("");
  const [dragging, setDragging] = useState(false);

  const [clipLength, setClipLength] = useState(60);
  const [clipCount, setClipCount] = useState(5);
  const [customLength, setCustomLength] = useState(60);
  const [customCount, setCustomCount] = useState(5);

  const [format, setFormat] = useState("9:16");
  const [quality, setQuality] = useState("1080p");
  const [subtitleStyle, setSubtitleStyle] = useState("highlight");
  const [subtitles, setSubtitles] = useState(true);
  const [music, setMusic] = useState(false);
  const [zoom, setZoom] = useState(true);
  const [transitions, setTransitions] = useState(true);
  const [faceTracking, setFaceTracking] = useState(true);
  const [effects, setEffects] = useState(true);
  const [aiAnalysis, setAiAnalysis] = useState(true);

  const [projects, setProjects] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("vexora-projects") || "[]");
    } catch {
      return [];
    }
  });

  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const fileInput = useRef(null);
  const t = translations[language];

  useEffect(() => {
    localStorage.setItem("vexora-projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 4500);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    return () => {
      if (fileUrl) URL.revokeObjectURL(fileUrl);
    };
  }, [fileUrl]);

  const showNotice = (message) => setNotice(message);

  const changePage = (id) => {
    setPage(id);
    setMobileMenu(false);
  };

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("video/")) {
      showNotice(t.uploadError);
      return;
    }

    if (fileUrl) URL.revokeObjectURL(fileUrl);

    setFile(selectedFile);
    setFileUrl(URL.createObjectURL(selectedFile));
    setVideoLink("");
    showNotice(selectedFile.name);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    const dropped = event.dataTransfer.files?.[0];
    if (dropped) handleFile(dropped);
  };

  const validLink = (value) => {
    try {
      const url = new URL(value);
      return ["http:", "https:"].includes(url.protocol);
    } catch {
      return false;
    }
  };

  const createProject = () => {
    if (!file && !videoLink.trim()) {
      showNotice(t.selectSource);
      return;
    }

    if (videoLink.trim() && !validLink(videoLink.trim())) {
      showNotice(t.invalidLink);
      return;
    }

    const project = {
      id: crypto.randomUUID(),
      name: file?.name || "Video link project",
      source: file ? "file" : "link",
      link: file ? "" : videoLink.trim(),
      size: file ? file.size : 0,
      createdAt: new Date().toISOString(),
      duration: clipLength,
      count: clipCount,
      format,
      quality,
      status: "waiting"
    };

    setProjects(previous => [project, ...previous]);

    showNotice(t.projectReady + " " + t.backendNeeded);
    setPage("projects");
  };

  const removeProject = (id) => {
    if (!window.confirm(t.removeConfirm)) return;
    setProjects(previous => previous.filter(item => item.id !== id));
  };

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  const formatSize = (bytes) => {
    if (!bytes) return "Link";
    return bytes > 1024 * 1024
      ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
      : `${(bytes / 1024).toFixed(1)} KB`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString(
      language === "uk" ? "uk-UA" : language === "ru" ? "ru-RU" : "en-US"
    );
  };

  const adminLogin = () => {
    showNotice("Захист адмінпанелі ще не налаштований на сервері. Вхід поки вимкнений.");
    setAdminPassword("");
  };

  const renderSidebar = () => (
    <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
      <div className="brand">
        <div className="brand-mark">
          <Sparkles size={23} strokeWidth={2.2} />
        </div>
        <div className="brand-name">
          <span>VEXORA</span>
          <small>AI STUDIO</small>
        </div>
        <button className="mobile-close" onClick={() => setMobileMenu(false)}>
          <X size={20} />
        </button>
      </div>

      <div className="sidebar-label">{t.workspace}</div>

      <nav className="nav-list">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${page === item.id ? "selected" : ""}`}
              onClick={() => changePage(item.id)}
            >
              <Icon size={19} />
              <span>{t[item.key]}</span>
              {page === item.id && <span className="nav-indicator" />}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-divider" />

      <div className="sidebar-label">{t.intelligence}</div>

      <button className="nav-item" onClick={() => changePage("create")}>
        <WandSparkles size={19} />
        <span>AI Clipper</span>
        <span className="new-label">NEW</span>
      </button>

      <div className="sidebar-bottom">
        <div className="sidebar-status">
          <div className="status-dot" />
          <div>
            <strong>VEXORA AI</strong>
            <small>{t.localMode}</small>
          </div>
        </div>

        <button className="nav-item admin-nav" onClick={() => changePage("admin")}>
          <Shield size={18} />
          <span>{t.admin}</span>
          <Lock size={13} />
        </button>

        <div className="sidebar-footer">
          <span>VEXORA AI</span>
          <span>v1.0.0</span>
        </div>
      </div>
    </aside>
  );

  const renderHeader = () => (
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobile-menu-button" onClick={() => setMobileMenu(true)}>
          <Menu size={22} />
        </button>
        <div className="breadcrumb">
          <span>VEXORA</span>
          <ChevronRight size={14} />
          <strong>{t[page] || t.admin}</strong>
        </div>
      </div>

      <div className="topbar-actions">
        <div className="language-select">
          <Languages size={17} />
          <select value={language} onChange={e => setLanguage(e.target.value)}>
            <option value="uk">UA</option>
            <option value="en">EN</option>
            <option value="ru">RU</option>
          </select>
          <ChevronDown size={13} />
        </div>

        <div className="user-avatar">
          <Sparkles size={18} />
        </div>
      </div>
    </header>
  );

  const renderDashboard = () => (
    <>
      <section className="hero-card">
        <div className="hero-content">
          <div className="hero-tag">
            <Sparkles size={14} />
            AI VIDEO INTELLIGENCE
          </div>

          <h1>
            {t.greeting}
            <br />
            <span>{t.greetingAccent}</span>
          </h1>

          <p>{t.description}</p>

          <button className="primary-button" onClick={() => changePage("create")}>
            <WandSparkles size={18} />
            {t.start}
            <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-core">
            <Sparkles size={53} />
          </div>
          <div className="visual-float float-one">
            <Scissors size={17} />
          </div>
          <div className="visual-float float-two">
            <Film size={18} />
          </div>
          <div className="visual-float float-three">
            <Zap size={17} />
          </div>
        </div>

        <div className="hero-decoration" />
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple"><FolderOpen size={20} /></div>
          <div>
            <small>{t.totalProjects}</small>
            <strong>{projects.length}</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue"><Video size={20} /></div>
          <div>
            <small>{t.completed}</small>
            <strong>0</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green"><HardDrive size={20} /></div>
          <div>
            <small>{t.storage}</small>
            <strong>Local</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange"><Activity size={20} /></div>
          <div>
            <small>{t.system}</small>
            <strong className="stat-ready">Ready</strong>
          </div>
        </div>
      </section>

      <section className="quick-actions">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WORKFLOW</span>
            <h2>{t.create}</h2>
          </div>
        </div>

        <div className="quick-grid">
          <button className="quick-card" onClick={() => changePage("create")}>
            <div className="quick-icon purple"><Upload size={22} /></div>
            <strong>{t.uploadTitle}</strong>
            <span>{t.browse}</span>
            <ArrowUpRight size={17} className="quick-arrow" />
          </button>

          <button className="quick-card" onClick={() => changePage("create")}>
            <div className="quick-icon blue"><Link2 size={22} /></div>
            <strong>{t.pasteLink}</strong>
            <span>YouTube та інші платформи</span>
            <ArrowUpRight size={17} className="quick-arrow" />
          </button>

          <button className="quick-card" onClick={() => changePage("projects")}>
            <div className="quick-icon green"><FolderOpen size={22} /></div>
            <strong>{t.projects}</strong>
            <span>{projects.length} projects</span>
            <ArrowUpRight size={17} className="quick-arrow" />
          </button>
        </div>
      </section>

      <section className="recent-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR WORK</span>
            <h2>{t.recent}</h2>
          </div>
          <button className="text-button" onClick={() => changePage("projects")}>
            {t.viewAll} <ArrowUpRight size={15} />
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><Film size={28} /></div>
            <strong>{t.noProjects}</strong>
            <p>{t.noProjectsDesc}</p>
          </div>
        ) : (
          <div className="project-grid">
            {projects.slice(0, 3).map(project => renderProjectCard(project))}
          </div>
        )}
      </section>
    </>
  );

  const renderProjectCard = (project) => (
    <article className="project-card" key={project.id}>
      <div className="project-thumbnail">
        <FileVideo size={29} />
        <span className="project-status">{t.comingSoon}</span>
      </div>
      <div className="project-info">
        <strong title={project.name}>{project.name}</strong>
        <small>{formatDate(project.createdAt)} · {formatSize(project.size)}</small>
        <div className="project-meta">
          <span>{project.count} {t.clips}</span>
          <span>{project.format}</span>
          <span>{project.quality}</span>
        </div>
      </div>
      <button
        className="icon-button danger-button"
        onClick={() => removeProject(project.id)}
        aria-label={t.delete}
      >
        <Trash2 size={16} />
      </button>
    </article>
  );

  const renderCreate = () => (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">AI VIDEO WORKSPACE</span>
          <h1>{t.create}</h1>
          <p>{t.description}</p>
        </div>
        <div className="heading-badge">
          <Sparkles size={15} /> AI STUDIO
        </div>
      </div>

      <section className="workspace-grid">
        <div className="main-workspace">
          <div className="panel">
            <SectionTitle icon={Upload} title={t.uploadTitle} description={t.uploadDesc} />

            <div
              className={`upload-zone ${dragging ? "dragging" : ""} ${file ? "has-file" : ""}`}
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInput.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === "Enter" && fileInput.current?.click()}
            >
              <input
                ref={fileInput}
                type="file"
                accept="video/*"
                hidden
                onChange={e => handleFile(e.target.files?.[0])}
              />

              {file ? (
                <>
                  <div className="upload-symbol success"><CheckCircle2 size={30} /></div>
                  <strong>{file.name}</strong>
                  <span>{formatSize(file.size)}</span>
                  <button
                    className="remove-file"
                    onClick={e => {
                      e.stopPropagation();
                      setFile(null);
                      setFileUrl("");
                    }}
                  >
                    <X size={14} /> {t.delete}
                  </button>
                </>
              ) : (
                <>
                  <div className="upload-symbol"><Upload size={29} /></div>
                  <strong>{t.uploadTitle}</strong>
                  <span>{t.uploadDesc}</span>
                  <span className="file-types">{t.supported}</span>
                  <button className="secondary-button">
                    <FolderOpen size={16} /> {t.browse}
                  </button>
                </>
              )}
            </div>

            <div className="or-divider"><span>{t.or}</span></div>

            <label className="field-label">{t.pasteLink}</label>
            <div className="link-input-wrap">
              <Link2 size={18} />
              <input
                value={videoLink}
                onChange={e => {
                  setVideoLink(e.target.value);
                  if (e.target.value) {
                    setFile(null);
                    setFileUrl("");
                  }
                }}
                placeholder={t.linkPlaceholder}
              />
              <button
                onClick={() => {
                  if (!videoLink.trim()) return showNotice(t.selectSource);
                  if (!validLink(videoLink.trim())) return showNotice(t.invalidLink);
                  showNotice("Посилання додано. Потрібне підключення сервісу завантаження.");
                }}
              >
                <Check size={17} />
              </button>
            </div>

            <p className="field-hint">
              <AlertCircle size={13} />
              Не всі платформи дозволяють автоматичне завантаження відео.
            </p>
          </div>

          <div className="panel">
            <SectionTitle icon={SlidersHorizontal} title={t.analyze} description={t.custom} />

            <div className="setting-block">
              <div className="setting-heading">
                <label>{t.clipLength}</label>
                <strong>{clipLength} {t.seconds}</strong>
              </div>
              <input
                className="range-input"
                type="range"
                min="15"
                max="180"
                step="5"
                value={clipLength}
                onChange={e => setClipLength(Number(e.target.value))}
              />
              <div className="range-labels"><span>15 sec</span><span>180 sec</span></div>
              <div className="preset-row">
                {[15, 30, 60, 90, 120].map(value => (
                  <button
                    key={value}
                    className={clipLength === value ? "preset active" : "preset"}
                    onClick={() => setClipLength(value)}
                  >
                    {value}s
                  </button>
                ))}
              </div>
            </div>

            <div className="setting-block">
              <div className="setting-heading">
                <label>{t.clipCount}</label>
                <strong>{clipCount} {t.clips}</strong>
              </div>
              <input
                className="range-input"
                type="range"
                min="1"
                max="30"
                value={clipCount}
                onChange={e => setClipCount(Number(e.target.value))}
              />
              <div className="range-labels"><span>1</span><span>30</span></div>
            </div>

            <div className="setting-block">
              <label className="field-label">{t.format}</label>
              <div className="option-grid three">
                {[
                  { value: "9:16", label: "Vertical", sub: "TikTok / Reels", icon: Smartphone },
                  { value: "16:9", label: "Landscape", sub: "YouTube", icon: Monitor },
                  { value: "1:1", label: "Square", sub: "Instagram", icon: Crop }
                ].map(option => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.value}
                      className={`format-option ${format === option.value ? "active" : ""}`}
                      onClick={() => setFormat(option.value)}
                    >
                      <Icon size={22} />
                      <strong>{option.value}</strong>
                      <small>{option.sub}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="setting-block">
              <label className="field-label">{t.quality}</label>
              <div className="quality-options">
                {["360p", "720p", "1080p"].map(value => (
                  <button
                    key={value}
                    className={`quality-option ${quality === value ? "active" : ""}`}
                    onClick={() => setQuality(value)}
                  >
                    {quality === value && <Check size={14} />}
                    {value}
                  </button>
                ))}
              </div>
              <p className="field-hint">{t.qualityDesc}</p>
            </div>
          </div>

          <div className="panel">
            <SectionTitle icon={Subtitles} title={t.subtitles} description={t.subtitlesDesc} />
            <div className="setting-row">
              <div>
                <strong>{t.subtitles}</strong>
                <small>{t.subtitlesDesc}</small>
              </div>
              <Toggle checked={subtitles} onChange={setSubtitles} />
            </div>

            {subtitles && (
              <div className="setting-block">
                <label className="field-label">{t.subtitleStyle}</label>
                <div className="subtitle-styles">
                  {[
                    { id: "simple", name: "Classic", sample: "This is a subtitle" },
                    { id: "highlight", name: "Highlight", sample: "This is a subtitle" },
                    { id: "bold", name: "Bold", sample: "THIS IS A SUBTITLE" },
                    { id: "minimal", name: "Minimal", sample: "This is a subtitle" }
                  ].map(style => (
                    <button
                      key={style.id}
                      className={`subtitle-option ${subtitleStyle === style.id ? "active" : ""}`}
                      onClick={() => setSubtitleStyle(style.id)}
                    >
                      <div className={`subtitle-sample sample-${style.id}`}>{style.sample}</div>
                      <span>{style.name}</span>
                      {subtitleStyle === style.id && <CheckCircle2 size={14} />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="panel">
            <SectionTitle icon={Music2} title={t.audio} description={t.musicDesc} />
            <div className="setting-row">
              <div>
                <strong>{t.music}</strong>
                <small>{t.musicDesc}</small>
              </div>
              <Toggle checked={music} onChange={setMusic} />
            </div>
            {music && (
              <div className="music-note">
                <Volume2 size={17} />
                Гучність музики буде зменшуватися під час мовлення.
              </div>
            )}
          </div>

          <div className="panel">
            <SectionTitle icon={WandSparkles} title={t.effects} />

            {[
              [t.zoom, zoom, setZoom, Crop],
              [t.transitions, transitions, setTransitions, Sparkles],
              [t.faceTracking, faceTracking, setFaceTracking, Eye],
              ["Розумний вибір найкращих моментів", aiAnalysis, setAiAnalysis, Zap]
            ].map(([label, value, setter, Icon]) => (
              <div className="setting-row" key={label}>
                <div className="setting-row-label">
                  <Icon size={17} />
                  <strong>{label}</strong>
                </div>
                <Toggle checked={value} onChange={setter} />
              </div>
            ))}
          </div>

          <div className="create-footer">
            <button className="primary-button large" onClick={createProject}>
              <Sparkles size={19} />
              {t.createButton}
              <ArrowUpRight size={18} />
            </button>
            <p><Lock size={12} /> {t.noAccount}</p>
          </div>
        </div>

        <aside className="workspace-aside">
          <div className="panel preview-panel">
            <SectionTitle icon={Play} title={t.preview} />

            <div className="video-preview">
              {fileUrl ? (
                <video src={fileUrl} controls playsInline />
              ) : (
                <div className="preview-placeholder">
                  <div className="preview-play"><Play size={25} fill="currentColor" /></div>
                  <span>VIDEO PREVIEW</span>
                  <small>{t.noFile}</small>
                </div>
              )}
            </div>

            <div className="preview-details">
              <div><span>{t.format}</span><strong>{format}</strong></div>
              <div><span>{t.quality}</span><strong>{quality}</strong></div>
              <div><span>{t.clipLength}</span><strong>{clipLength}s</strong></div>
              <div><span>{t.clipCount}</span><strong>{clipCount}</strong></div>
            </div>
          </div>

          <div className="panel ai-info-panel">
            <div className="ai-info-icon"><Sparkles size={23} /></div>
            <h3>{t.findMoments}</h3>
            <p>{t.processingDesc}</p>
            <div className="ai-feature-list">
              <div><CheckCircle2 size={15} /> Аналіз змісту</div>
              <div><CheckCircle2 size={15} /> Аналіз емоцій</div>
              <div><CheckCircle2 size={15} /> Завершені речення</div>
              <div><CheckCircle2 size={15} /> Цікаві моменти</div>
            </div>
            <span className="coming-label">{t.notConnected}</span>
          </div>

          <div className="panel format-info">
            <div className="format-info-icon"><Zap size={19} /></div>
            <div>
              <strong>Smart clipping</strong>
              <p>AI-обробка буде підключена окремим сервером.</p>
            </div>
          </div>
        </aside>
      </section>
    </>
  );

  const renderProjects = () => (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR WORKSPACE</span>
          <h1>{t.projectsTitle}</h1>
          <p>{t.noProjectsDesc}</p>
        </div>
        <button className="primary-button" onClick={() => changePage("create")}>
          <Plus size={18} /> {t.create}
        </button>
      </div>

      <div className="panel">
        <div className="project-toolbar">
          <div className="search-field">
            <Search size={17} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={t.search}
            />
          </div>
          <span className="project-count">{filteredProjects.length} projects</span>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><FolderOpen size={28} /></div>
            <strong>{t.noProjects}</strong>
            <p>{t.noProjectsDesc}</p>
            <button className="secondary-button" onClick={() => changePage("create")}>
              <Plus size={16} /> {t.create}
            </button>
          </div>
        ) : (
          <div className="project-list">
            {filteredProjects.map(project => renderProjectCard(project))}
          </div>
        )}
      </div>
    </>
  );

  const renderHistory = () => (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">ACTIVITY</span>
          <h1>{t.history}</h1>
          <p>Історія створених проєктів.</p>
        </div>
      </div>
      <div className="panel">
        {projects.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><History size={28} /></div>
            <strong>{t.emptyHistory}</strong>
            <p>{t.noProjectsDesc}</p>
          </div>
        ) : (
          <div className="project-list">
            {projects.map(project => renderProjectCard(project))}
          </div>
        )}
      </div>
    </>
  );

  const renderSettings = () => (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">PREFERENCES</span>
          <h1>{t.settingsTitle}</h1>
          <p>Керуй налаштуваннями свого робочого простору.</p>
        </div>
      </div>

      <div className="settings-page-grid">
        <div className="panel">
          <SectionTitle icon={Languages} title={t.general} />
          <div className="setting-row">
            <div><strong>{t.language}</strong><small>Мова всього інтерфейсу.</small></div>
            <select className="settings-select" value={language} onChange={e => setLanguage(e.target.value)}>
              <option value="uk">Українська</option>
              <option value="en">English</option>
              <option value="ru">Русский</option>
            </select>
          </div>
          <div className="setting-row">
            <div><strong>Тема</strong><small>Основний вигляд застосунку.</small></div>
            <span className="theme-badge">Dark / Liquid Glass</span>
          </div>
          <div className="setting-row">
            <div><strong>{t.noAccount}</strong><small>Твої налаштування зберігаються локально.</small></div>
            <CheckCircle2 size={19} className="success-icon" />
          </div>
        </div>

        <div className="panel">
          <SectionTitle icon={Shield} title={t.privacy} />
          <div className="setting-row">
            <div><strong>Локальна історія</strong><small>Дані проєктів зберігаються у браузері.</small></div>
            <CheckCircle2 size={19} className="success-icon" />
          </div>
          <div className="setting-row">
            <div><strong>Серверне зберігання</strong><small>Поки не підключено.</small></div>
            <span className="coming-label">{t.comingSoon}</span>
          </div>
          <div className="setting-row">
            <div><strong>Автоматичне видалення</strong><small>Буде доступно після підключення сховища.</small></div>
            <Lock size={17} />
          </div>
        </div>

        <div className="panel">
          <SectionTitle icon={InfoIcon} title={t.about} />
          <div className="setting-row">
            <strong>{t.version}</strong>
            <span>1.0.0</span>
          </div>
          <div className="setting-row">
            <strong>Platform</strong>
            <span>VEXORA AI</span>
          </div>
          <div className="setting-row">
            <strong>Registration</strong>
            <span>Not required</span>
          </div>
        </div>
      </div>
    </>
  );

  const InfoIcon = CircleHelp;

  const renderAdmin = () => (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">RESTRICTED AREA</span>
          <h1>{t.adminTitle}</h1>
          <p>{t.protectedDesc}</p>
        </div>
        <div className="heading-badge"><Lock size={14} /> PRIVATE</div>
      </div>

      <div className="panel admin-login-panel">
        <div className="admin-lock-icon"><Shield size={34} /></div>
        <h2>{t.adminLogin}</h2>
        <p>{t.protectedDesc}</p>
        <div className="admin-input">
          <input
            type={showPassword ? "text" : "password"}
            value={adminPassword}
            onChange={e => setAdminPassword(e.target.value)}
            placeholder={t.password}
          />
          <button onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        <button className="primary-button" onClick={adminLogin}>
          <Lock size={16} /> {t.login}
        </button>
        <div className="admin-warning">
          <AlertCircle size={16} />
          Справжня перевірка пароля має виконуватися на сервері. Ця форма поки не відкриває адмінпанель.
        </div>
      </div>
    </>
  );

  return (
    <div className="app-shell">
      {mobileMenu && <div className="mobile-overlay" onClick={() => setMobileMenu(false)} />}
      {renderSidebar()}

      <main className="main-content">
        {renderHeader()}

        <div className="page-content">
          {page === "dashboard" && renderDashboard()}
          {page === "create" && renderCreate()}
          {page === "projects" && renderProjects()}
          {page === "history" && renderHistory()}
          {page === "settings" && renderSettings()}
          {page === "admin" && renderAdmin()}

          <footer className="app-footer">
            <div>
              <span className="footer-logo">VEXORA AI</span>
              <span>Intelligent video creation platform</span>
            </div>
            <span>© 2026 VEXORA AI</span>
          </footer>
        </div>
      </main>

      {notice && (
        <div className="toast-message">
          <AlertCircle size={18} />
          <span>{notice}</span>
          <button onClick={() => setNotice("")}><X size={16} /></button>
        </div>
      )}
    </div>
  );
}

export default App;
