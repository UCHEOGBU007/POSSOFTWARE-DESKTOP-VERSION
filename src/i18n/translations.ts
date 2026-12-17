export const languages = [
  { code: "en", name: "English" },

  { code: "fr", name: "Français" },

  { code: "de", name: "Deutsch" },

  { code: "id", name: "Bahasa Indonesia" },

  { code: "th", name: "ไทย" },

  { code: "vi", name: "Tiếng Việt" },

  { code: "nl", name: "Nederlands" },

  { code: "es", name: "Español" },

  { code: "pt", name: "Português" },

  { code: "ar", name: "العربية" },

  { code: "tr", name: "Türkçe" },
] as const

export type Language = typeof languages[number]["code"]

export function isLanguage(value: string): value is Language {
  return languages.some(({ code }) => code === value)
}

const english = {
  language: "Language",

  selectLanguage: "Select language",

  dashboard: "Dashboard",

  outlets: "Outlets",

  staffCashiers: "Staff & Cashiers",

  billingTier: "Billing & Tier",

  reports: "Reports",

  activityLog: "Activity Log",

  settings: "Settings",

  posTerminal: "POS Terminal",

  inventory: "Inventory",

  salesHistory: "Sales History",

  customers: "Customers",

  expenses: "Expenses",

  signOut: "Sign Out",

  online: "Online",

  offline: "Offline",

  lightMode: "Light Mode",

  darkMode: "Dark Mode",

  toggleNavigationMenu: "Toggle navigation menu",

  closeSidebar: "Close sidebar",

  loading: "Loading...",

  merchantPortal: "Merchant Portal",

  merchantPortalDescription:
    "Manage your multi-outlet business, staff, and real-time analytics",

  emailAddress: "Email address",

  password: "Password",

  forgotPassword: "Forgot password?",

  signingIn: "Signing in...",

  signInDashboard: "Sign in to Dashboard",

  noAccount: "Don't have an account?",

  registerMerchant: "Register Merchant",

  outletStaffMember: "Are you an outlet staff member?",

  outletStaffLogin: "Outlet Staff Login",

  staffTerminalSignIn: "Staff terminal sign in",

  staffEmail: "Staff email",

  staffPassword: "Staff password",

  signInToPOS: "Sign in to POS",

  merchantAdminLogin: "Merchant Admin Login",
} as const

export type TranslationKey = keyof typeof english

type TranslationCatalog = Record<TranslationKey, string>

export const translations: Record<Language, TranslationCatalog> = {
  en: english,

  fr: {
    language: "Langue",
    selectLanguage: "Choisir la langue",
    dashboard: "Tableau de bord",
    outlets: "Points de vente",

    staffCashiers: "Personnel et caissiers",
    billingTier: "Facturation et forfait",
    reports: "Rapports",

    activityLog: "Journal d’activité",
    settings: "Paramètres",
    posTerminal: "Terminal de caisse",
    inventory: "Stock",

    salesHistory: "Historique des ventes",
    customers: "Clients",
    expenses: "Dépenses",
    signOut: "Déconnexion",

    online: "En ligne",
    offline: "Hors ligne",
    lightMode: "Mode clair",
    darkMode: "Mode sombre",

    toggleNavigationMenu: "Ouvrir ou fermer le menu de navigation",
    closeSidebar: "Fermer le menu latéral",

    loading: "Chargement…",
    merchantPortal: "Espace marchand",

    merchantPortalDescription:
      "Gérez vos points de vente, votre personnel et vos analyses en temps réel",

    emailAddress: "Adresse e-mail",
    password: "Mot de passe",
    forgotPassword: "Mot de passe oublié ?",

    signingIn: "Connexion…",
    signInDashboard: "Se connecter au tableau de bord",

    noAccount: "Vous n’avez pas de compte ?",
    registerMerchant: "Inscrire un marchand",

    outletStaffMember: "Vous travaillez dans un point de vente ?",
    outletStaffLogin: "Connexion du personnel",

    staffTerminalSignIn: "Connexion du personnel au terminal",
    staffEmail: "E-mail du personnel",

    staffPassword: "Mot de passe du personnel",
    signInToPOS: "Se connecter à la caisse",

    merchantAdminLogin: "Connexion administrateur marchand",
  },

  de: {
    language: "Sprache",
    selectLanguage: "Sprache auswählen",
    dashboard: "Dashboard",
    outlets: "Filialen",

    staffCashiers: "Personal und Kassenkräfte",
    billingTier: "Abrechnung und Tarif",
    reports: "Berichte",

    activityLog: "Aktivitätsprotokoll",
    settings: "Einstellungen",
    posTerminal: "Kassenterminal",
    inventory: "Lagerbestand",

    salesHistory: "Verkaufsverlauf",
    customers: "Kunden",
    expenses: "Ausgaben",
    signOut: "Abmelden",

    online: "Online",
    offline: "Offline",
    lightMode: "Heller Modus",
    darkMode: "Dunkler Modus",

    toggleNavigationMenu: "Navigationsmenü umschalten",
    closeSidebar: "Seitenleiste schließen",
    loading: "Wird geladen…",

    merchantPortal: "Händlerportal",
    merchantPortalDescription:
      "Verwalten Sie Filialen, Personal und Echtzeitberichte",

    emailAddress: "E-Mail-Adresse",
    password: "Passwort",
    forgotPassword: "Passwort vergessen?",

    signingIn: "Anmeldung läuft…",
    signInDashboard: "Beim Dashboard anmelden",
    noAccount: "Noch kein Konto?",

    registerMerchant: "Händler registrieren",
    outletStaffMember: "Sind Sie Mitarbeiter einer Filiale?",

    outletStaffLogin: "Mitarbeiteranmeldung",
    staffTerminalSignIn: "Mitarbeiter am Terminal anmelden",

    staffEmail: "Mitarbeiter-E-Mail",
    staffPassword: "Mitarbeiterpasswort",
    signInToPOS: "An der Kasse anmelden",

    merchantAdminLogin: "Händler-Admin-Anmeldung",
  },

  id: {
    language: "Bahasa",
    selectLanguage: "Pilih bahasa",
    dashboard: "Dasbor",
    outlets: "Gerai",

    staffCashiers: "Staf & Kasir",
    billingTier: "Tagihan & Paket",
    reports: "Laporan",

    activityLog: "Log Aktivitas",
    settings: "Pengaturan",
    posTerminal: "Terminal POS",
    inventory: "Inventaris",

    salesHistory: "Riwayat Penjualan",
    customers: "Pelanggan",
    expenses: "Pengeluaran",
    signOut: "Keluar",

    online: "Online",
    offline: "Offline",
    lightMode: "Mode Terang",
    darkMode: "Mode Gelap",

    toggleNavigationMenu: "Buka atau tutup menu navigasi",
    closeSidebar: "Tutup bilah samping",
    loading: "Memuat…",

    merchantPortal: "Portal Pedagang",
    merchantPortalDescription:
      "Kelola gerai, staf, dan analitik bisnis secara real-time",

    emailAddress: "Alamat email",
    password: "Kata sandi",
    forgotPassword: "Lupa kata sandi?",

    signingIn: "Sedang masuk…",
    signInDashboard: "Masuk ke Dasbor",
    noAccount: "Belum punya akun?",

    registerMerchant: "Daftarkan Pedagang",
    outletStaffMember: "Apakah Anda staf gerai?",

    outletStaffLogin: "Masuk Staf Gerai",
    staffTerminalSignIn: "Masuk terminal staf",

    staffEmail: "Email staf",
    staffPassword: "Kata sandi staf",
    signInToPOS: "Masuk ke POS",

    merchantAdminLogin: "Masuk Admin Pedagang",
  },

  th: {
    language: "ภาษา",
    selectLanguage: "เลือกภาษา",
    dashboard: "แดชบอร์ด",
    outlets: "สาขา",

    staffCashiers: "พนักงานและแคชเชียร์",
    billingTier: "การเรียกเก็บเงินและแพ็กเกจ",
    reports: "รายงาน",

    activityLog: "บันทึกกิจกรรม",
    settings: "การตั้งค่า",
    posTerminal: "เครื่อง POS",
    inventory: "สินค้าคงคลัง",

    salesHistory: "ประวัติการขาย",
    customers: "ลูกค้า",
    expenses: "ค่าใช้จ่าย",
    signOut: "ออกจากระบบ",

    online: "ออนไลน์",
    offline: "ออฟไลน์",
    lightMode: "โหมดสว่าง",
    darkMode: "โหมดมืด",

    toggleNavigationMenu: "เปิดหรือปิดเมนูนำทาง",
    closeSidebar: "ปิดแถบด้านข้าง",
    loading: "กำลังโหลด…",

    merchantPortal: "พอร์ทัลผู้ค้า",
    merchantPortalDescription: "จัดการสาขา พนักงาน และข้อมูลวิเคราะห์แบบเรียลไทม์",

    emailAddress: "อีเมล",
    password: "รหัสผ่าน",
    forgotPassword: "ลืมรหัสผ่าน?",

    signingIn: "กำลังเข้าสู่ระบบ…",
    signInDashboard: "เข้าสู่แดชบอร์ด",
    noAccount: "ยังไม่มีบัญชี?",

    registerMerchant: "ลงทะเบียนผู้ค้า",
    outletStaffMember: "คุณเป็นพนักงานสาขาหรือไม่?",

    outletStaffLogin: "เข้าสู่ระบบพนักงานสาขา",
    staffTerminalSignIn: "เข้าสู่ระบบเครื่องพนักงาน",

    staffEmail: "อีเมลพนักงาน",
    staffPassword: "รหัสผ่านพนักงาน",
    signInToPOS: "เข้าสู่ระบบ POS",

    merchantAdminLogin: "เข้าสู่ระบบผู้ดูแลร้านค้า",
  },

  vi: {
    language: "Ngôn ngữ",
    selectLanguage: "Chọn ngôn ngữ",
    dashboard: "Bảng điều khiển",
    outlets: "Cửa hàng",

    staffCashiers: "Nhân viên và thu ngân",
    billingTier: "Thanh toán và gói dịch vụ",
    reports: "Báo cáo",

    activityLog: "Nhật ký hoạt động",
    settings: "Cài đặt",
    posTerminal: "Thiết bị POS",
    inventory: "Hàng tồn kho",

    salesHistory: "Lịch sử bán hàng",
    customers: "Khách hàng",
    expenses: "Chi phí",
    signOut: "Đăng xuất",

    online: "Trực tuyến",
    offline: "Ngoại tuyến",
    lightMode: "Giao diện sáng",
    darkMode: "Giao diện tối",

    toggleNavigationMenu: "Bật hoặc tắt menu điều hướng",
    closeSidebar: "Đóng thanh bên",
    loading: "Đang tải…",

    merchantPortal: "Cổng thông tin người bán",
    merchantPortalDescription:
      "Quản lý cửa hàng, nhân viên và phân tích theo thời gian thực",

    emailAddress: "Địa chỉ email",
    password: "Mật khẩu",
    forgotPassword: "Quên mật khẩu?",

    signingIn: "Đang đăng nhập…",
    signInDashboard: "Đăng nhập vào bảng điều khiển",
    noAccount: "Chưa có tài khoản?",

    registerMerchant: "Đăng ký người bán",
    outletStaffMember: "Bạn là nhân viên cửa hàng?",

    outletStaffLogin: "Đăng nhập nhân viên cửa hàng",
    staffTerminalSignIn: "Nhân viên đăng nhập thiết bị",

    staffEmail: "Email nhân viên",
    staffPassword: "Mật khẩu nhân viên",
    signInToPOS: "Đăng nhập POS",

    merchantAdminLogin: "Đăng nhập quản trị người bán",
  },

  nl: {
    language: "Taal",
    selectLanguage: "Taal selecteren",
    dashboard: "Dashboard",
    outlets: "Vestigingen",

    staffCashiers: "Medewerkers en kassamedewerkers",
    billingTier: "Facturering en abonnement",
    reports: "Rapporten",

    activityLog: "Activiteitenlogboek",
    settings: "Instellingen",
    posTerminal: "POS-terminal",
    inventory: "Voorraad",

    salesHistory: "Verkoopgeschiedenis",
    customers: "Klanten",
    expenses: "Uitgaven",
    signOut: "Afmelden",

    online: "Online",
    offline: "Offline",
    lightMode: "Lichte modus",
    darkMode: "Donkere modus",

    toggleNavigationMenu: "Navigatiemenu openen of sluiten",
    closeSidebar: "Zijbalk sluiten",
    loading: "Laden…",

    merchantPortal: "Handelaarsportaal",
    merchantPortalDescription:
      "Beheer vestigingen, medewerkers en realtime analyses",

    emailAddress: "E-mailadres",
    password: "Wachtwoord",
    forgotPassword: "Wachtwoord vergeten?",

    signingIn: "Aanmelden…",
    signInDashboard: "Aanmelden bij dashboard",
    noAccount: "Nog geen account?",

    registerMerchant: "Handelaar registreren",
    outletStaffMember: "Werkt u bij een vestiging?",

    outletStaffLogin: "Aanmelden voor vestigingsmedewerkers",
    staffTerminalSignIn: "Medewerker aanmelden bij terminal",

    staffEmail: "E-mailadres medewerker",
    staffPassword: "Wachtwoord medewerker",
    signInToPOS: "Aanmelden bij POS",

    merchantAdminLogin: "Aanmelden voor winkelbeheer",
  },

  es: {
    language: "Idioma",
    selectLanguage: "Seleccionar idioma",
    dashboard: "Panel",
    outlets: "Tiendas",

    staffCashiers: "Personal y cajeros",
    billingTier: "Facturación y plan",
    reports: "Informes",

    activityLog: "Registro de actividad",
    settings: "Configuración",
    posTerminal: "Terminal POS",
    inventory: "Inventario",

    salesHistory: "Historial de ventas",
    customers: "Clientes",
    expenses: "Gastos",
    signOut: "Cerrar sesión",

    online: "En línea",
    offline: "Sin conexión",
    lightMode: "Modo claro",
    darkMode: "Modo oscuro",

    toggleNavigationMenu: "Mostrar u ocultar el menú de navegación",
    closeSidebar: "Cerrar barra lateral",

    loading: "Cargando…",
    merchantPortal: "Portal del comerciante",

    merchantPortalDescription:
      "Administra tus tiendas, personal y análisis en tiempo real",

    emailAddress: "Correo electrónico",
    password: "Contraseña",
    forgotPassword: "¿Olvidaste tu contraseña?",

    signingIn: "Iniciando sesión…",
    signInDashboard: "Entrar al panel",
    noAccount: "¿No tienes una cuenta?",

    registerMerchant: "Registrar comerciante",
    outletStaffMember: "¿Trabajas en una tienda?",

    outletStaffLogin: "Acceso para personal de tienda",
    staffTerminalSignIn: "Acceso del personal al terminal",

    staffEmail: "Correo del personal",
    staffPassword: "Contraseña del personal",
    signInToPOS: "Entrar al POS",

    merchantAdminLogin: "Acceso de administración del comerciante",
  },

  pt: {
    language: "Idioma",
    selectLanguage: "Selecionar idioma",
    dashboard: "Painel",
    outlets: "Lojas",

    staffCashiers: "Equipe e caixas",
    billingTier: "Cobrança e plano",
    reports: "Relatórios",

    activityLog: "Registro de atividades",
    settings: "Configurações",
    posTerminal: "Terminal POS",
    inventory: "Estoque",

    salesHistory: "Histórico de vendas",
    customers: "Clientes",
    expenses: "Despesas",
    signOut: "Sair",

    online: "Online",
    offline: "Offline",
    lightMode: "Modo claro",
    darkMode: "Modo escuro",

    toggleNavigationMenu: "Abrir ou fechar o menu de navegação",
    closeSidebar: "Fechar barra lateral",

    loading: "Carregando…",
    merchantPortal: "Portal do comerciante",

    merchantPortalDescription:
      "Gerencie suas lojas, equipe e análises em tempo real",

    emailAddress: "Endereço de e-mail",
    password: "Senha",
    forgotPassword: "Esqueceu a senha?",

    signingIn: "Entrando…",
    signInDashboard: "Entrar no painel",
    noAccount: "Ainda não tem uma conta?",

    registerMerchant: "Cadastrar comerciante",
    outletStaffMember: "Você trabalha em uma loja?",

    outletStaffLogin: "Acesso da equipe da loja",
    staffTerminalSignIn: "Acesso da equipe ao terminal",

    staffEmail: "E-mail da equipe",
    staffPassword: "Senha da equipe",
    signInToPOS: "Entrar no POS",

    merchantAdminLogin: "Acesso administrativo do comerciante",
  },

  ar: {
    language: "اللغة",
    selectLanguage: "اختر اللغة",
    dashboard: "لوحة التحكم",
    outlets: "الفروع",

    staffCashiers: "الموظفون وأمناء الصندوق",
    billingTier: "الفوترة والخطة",
    reports: "التقارير",

    activityLog: "سجل النشاط",
    settings: "الإعدادات",
    posTerminal: "نقطة البيع",
    inventory: "المخزون",

    salesHistory: "سجل المبيعات",
    customers: "العملاء",
    expenses: "المصروفات",
    signOut: "تسجيل الخروج",

    online: "متصل",
    offline: "غير متصل",
    lightMode: "الوضع الفاتح",
    darkMode: "الوضع الداكن",

    toggleNavigationMenu: "إظهار أو إخفاء قائمة التنقل",
    closeSidebar: "إغلاق الشريط الجانبي",

    loading: "جارٍ التحميل…",
    merchantPortal: "بوابة التاجر",

    merchantPortalDescription: "أدر فروعك وموظفيك وتحليلاتك في الوقت الفعلي",

    emailAddress: "البريد الإلكتروني",
    password: "كلمة المرور",
    forgotPassword: "هل نسيت كلمة المرور؟",

    signingIn: "جارٍ تسجيل الدخول…",
    signInDashboard: "تسجيل الدخول إلى لوحة التحكم",

    noAccount: "ليس لديك حساب؟",
    registerMerchant: "تسجيل تاجر",
    outletStaffMember: "هل تعمل في أحد الفروع؟",

    outletStaffLogin: "دخول موظفي الفرع",
    staffTerminalSignIn: "تسجيل دخول الموظف إلى الجهاز",

    staffEmail: "البريد الإلكتروني للموظف",
    staffPassword: "كلمة مرور الموظف",
    signInToPOS: "تسجيل الدخول إلى نقطة البيع",

    merchantAdminLogin: "دخول مسؤول التاجر",
  },

  tr: {
    language: "Dil",
    selectLanguage: "Dil seçin",
    dashboard: "Kontrol Paneli",
    outlets: "Şubeler",

    staffCashiers: "Personel ve Kasiyerler",
    billingTier: "Faturalandırma ve Plan",
    reports: "Raporlar",

    activityLog: "Etkinlik Kaydı",
    settings: "Ayarlar",
    posTerminal: "POS Terminali",
    inventory: "Envanter",

    salesHistory: "Satış Geçmişi",
    customers: "Müşteriler",
    expenses: "Giderler",
    signOut: "Çıkış Yap",

    online: "Çevrimiçi",
    offline: "Çevrimdışı",
    lightMode: "Açık Mod",
    darkMode: "Koyu Mod",

    toggleNavigationMenu: "Gezinme menüsünü aç veya kapat",
    closeSidebar: "Kenar çubuğunu kapat",

    loading: "Yükleniyor…",
    merchantPortal: "Satıcı Portalı",

    merchantPortalDescription:
      "Şubelerinizi, personelinizi ve gerçek zamanlı analizleri yönetin",

    emailAddress: "E-posta adresi",
    password: "Şifre",
    forgotPassword: "Şifrenizi mi unuttunuz?",

    signingIn: "Giriş yapılıyor…",
    signInDashboard: "Kontrol Paneline Giriş Yap",
    noAccount: "Hesabınız yok mu?",

    registerMerchant: "Satıcı Kaydı",
    outletStaffMember: "Bir şubede mi çalışıyorsunuz?",

    outletStaffLogin: "Şube Personeli Girişi",
    staffTerminalSignIn: "Personel terminal girişi",

    staffEmail: "Personel e-postası",
    staffPassword: "Personel şifresi",
    signInToPOS: "POS'a Giriş Yap",

    merchantAdminLogin: "Satıcı Yönetici Girişi",
  },
}

const pageTextTranslations: Record<string, Partial<Record<Language, string>>> =
  {
    Save: {
      fr: "Enregistrer",
      de: "Speichern",
      id: "Simpan",
      th: "บันทึก",
      vi: "Lưu",
      nl: "Opslaan",
      es: "Guardar",
      pt: "Salvar",
      ar: "حفظ",
      tr: "Kaydet",
    },

    Cancel: {
      fr: "Annuler",
      de: "Abbrechen",
      id: "Batal",
      th: "ยกเลิก",
      vi: "Hủy",
      nl: "Annuleren",
      es: "Cancelar",
      pt: "Cancelar",
      ar: "إلغاء",
      tr: "İptal",
    },

    Close: {
      fr: "Fermer",
      de: "Schließen",
      id: "Tutup",
      th: "ปิด",
      vi: "Đóng",
      nl: "Sluiten",
      es: "Cerrar",
      pt: "Fechar",
      ar: "إغلاق",
      tr: "Kapat",
    },

    Edit: {
      fr: "Modifier",
      de: "Bearbeiten",
      id: "Edit",
      th: "แก้ไข",
      vi: "Chỉnh sửa",
      nl: "Bewerken",
      es: "Editar",
      pt: "Editar",
      ar: "تعديل",
      tr: "Düzenle",
    },

    Delete: {
      fr: "Supprimer",
      de: "Löschen",
      id: "Hapus",
      th: "ลบ",
      vi: "Xóa",
      nl: "Verwijderen",
      es: "Eliminar",
      pt: "Excluir",
      ar: "حذف",
      tr: "Sil",
    },

    Remove: {
      fr: "Retirer",
      de: "Entfernen",
      id: "Hapus",
      th: "นำออก",
      vi: "Xóa",
      nl: "Verwijderen",
      es: "Quitar",
      pt: "Remover",
      ar: "إزالة",
      tr: "Kaldır",
    },

    Add: {
      fr: "Ajouter",
      de: "Hinzufügen",
      id: "Tambah",
      th: "เพิ่ม",
      vi: "Thêm",
      nl: "Toevoegen",
      es: "Añadir",
      pt: "Adicionar",
      ar: "إضافة",
      tr: "Ekle",
    },

    Apply: {
      fr: "Appliquer",
      de: "Anwenden",
      id: "Terapkan",
      th: "ใช้",
      vi: "Áp dụng",
      nl: "Toepassen",
      es: "Aplicar",
      pt: "Aplicar",
      ar: "تطبيق",
      tr: "Uygula",
    },

    Upload: {
      fr: "Téléverser",
      de: "Hochladen",
      id: "Unggah",
      th: "อัปโหลด",
      vi: "Tải lên",
      nl: "Uploaden",
      es: "Subir",
      pt: "Enviar",
      ar: "تحميل",
      tr: "Yükle",
    },

    Create: {
      fr: "Créer",
      de: "Erstellen",
      id: "Buat",
      th: "สร้าง",
      vi: "Tạo",
      nl: "Aanmaken",
      es: "Crear",
      pt: "Criar",
      ar: "إنشاء",
      tr: "Oluştur",
    },

    "No customers yet": {
      fr: "Aucun client pour le moment",
      de: "Noch keine Kunden vorhanden",
      id: "Belum ada pelanggan",
      th: "ยังไม่มีลูกค้า",
      vi: "Chưa có khách hàng",
      nl: "Nog geen klanten",
      es: "Aún no hay clientes",
      pt: "Ainda não há clientes",
      ar: "لا يوجد عملاء بعد",
      tr: "Henüz müşteri yok",
    },

    "No products found": {
      fr: "Aucun produit trouvé",
      de: "Keine Produkte gefunden",
      id: "Produk tidak ditemukan",
      th: "ไม่พบสินค้า",
      vi: "Không tìm thấy sản phẩm",
      nl: "Geen producten gevonden",
      es: "No se encontraron productos",
      pt: "Nenhum produto encontrado",
      ar: "لم يتم العثور على منتجات",
      tr: "Ürün bulunamadı",
    },

    "No sales data yet.": {
      fr: "Aucune donnée de vente pour le moment.",
      de: "Noch keine Verkaufsdaten vorhanden.",
      id: "Belum ada data penjualan.",
      th: "ยังไม่มีข้อมูลการขาย",
      vi: "Chưa có dữ liệu bán hàng.",
      nl: "Nog geen verkoopgegevens.",
      es: "Aún no hay datos de ventas.",
      pt: "Ainda não há dados de vendas.",
      ar: "لا توجد بيانات مبيعات بعد.",
      tr: "Henüz satış verisi yok.",
    },

    "No sales today.": {
      fr: "Aucune vente aujourd’hui.",
      de: "Heute keine Verkäufe.",
      id: "Tidak ada penjualan hari ini.",
      th: "วันนี้ยังไม่มีการขาย",
      vi: "Hôm nay chưa có giao dịch bán hàng.",
      nl: "Vandaag geen verkopen.",
      es: "No hay ventas hoy.",
      pt: "Não há vendas hoje.",
      ar: "لا توجد مبيعات اليوم.",
      tr: "Bugün satış yok.",
    },

    "No expenses recorded yet.": {
      fr: "Aucune dépense enregistrée pour le moment.",
      de: "Noch keine Ausgaben erfasst.",
      id: "Belum ada pengeluaran yang dicatat.",
      th: "ยังไม่มีการบันทึกค่าใช้จ่าย",
      vi: "Chưa có khoản chi nào được ghi nhận.",
      nl: "Er zijn nog geen uitgaven geregistreerd.",
      es: "Aún no hay gastos registrados.",
      pt: "Ainda não há despesas registradas.",
      ar: "لم يتم تسجيل أي مصروفات بعد.",
      tr: "Henüz gider kaydı yok.",
    },

    "No outlets yet": {
      fr: "Aucun point de vente pour le moment",
      de: "Noch keine Filialen vorhanden",
      id: "Belum ada gerai",
      th: "ยังไม่มีสาขา",
      vi: "Chưa có cửa hàng",
      nl: "Nog geen vestigingen",
      es: "Aún no hay tiendas",
      pt: "Ainda não há lojas",
      ar: "لا توجد فروع بعد",
      tr: "Henüz şube yok",
    },

    "No invoices yet.": {
      fr: "Aucune facture pour le moment.",
      de: "Noch keine Rechnungen vorhanden.",
      id: "Belum ada faktur.",
      th: "ยังไม่มีใบแจ้งหนี้",
      vi: "Chưa có hóa đơn.",
      nl: "Nog geen facturen.",
      es: "Aún no hay facturas.",
      pt: "Ainda não há faturas.",
      ar: "لا توجد فواتير بعد.",
      tr: "Henüz fatura yok.",
    },

    "No activity recorded yet.": {
      fr: "Aucune activité enregistrée pour le moment.",
      de: "Noch keine Aktivitäten erfasst.",
      id: "Belum ada aktivitas yang tercatat.",
      th: "ยังไม่มีบันทึกกิจกรรม",
      vi: "Chưa có hoạt động nào được ghi nhận.",
      nl: "Er zijn nog geen activiteiten geregistreerd.",
      es: "Aún no hay actividad registrada.",
      pt: "Ainda não há atividades registradas.",
      ar: "لم يتم تسجيل أي نشاط بعد.",
      tr: "Henüz etkinlik kaydı yok.",
    },

    "No data yet.": {
      fr: "Aucune donnée pour le moment.",
      de: "Noch keine Daten vorhanden.",
      id: "Belum ada data.",
      th: "ยังไม่มีข้อมูล",
      vi: "Chưa có dữ liệu.",
      nl: "Nog geen gegevens.",
      es: "Aún no hay datos.",
      pt: "Ainda não há dados.",
      ar: "لا توجد بيانات بعد.",
      tr: "Henüz veri yok.",
    },

    "Add Customer": {
      fr: "Ajouter un client",
      de: "Kunden hinzufügen",
      id: "Tambah Pelanggan",
      th: "เพิ่มลูกค้า",
      vi: "Thêm khách hàng",
      nl: "Klant toevoegen",
      es: "Añadir cliente",
      pt: "Adicionar cliente",
      ar: "إضافة عميل",
      tr: "Müşteri Ekle",
    },

    "Add First Customer": {
      fr: "Ajouter le premier client",
      de: "Ersten Kunden hinzufügen",
      id: "Tambah Pelanggan Pertama",
      th: "เพิ่มลูกค้าคนแรก",
      vi: "Thêm khách hàng đầu tiên",
      nl: "Eerste klant toevoegen",
      es: "Añadir el primer cliente",
      pt: "Adicionar o primeiro cliente",
      ar: "إضافة العميل الأول",
      tr: "İlk Müşteriyi Ekle",
    },

    "Add Product": {
      fr: "Ajouter un produit",
      de: "Produkt hinzufügen",
      id: "Tambah Produk",
      th: "เพิ่มสินค้า",
      vi: "Thêm sản phẩm",
      nl: "Product toevoegen",
      es: "Añadir producto",
      pt: "Adicionar produto",
      ar: "إضافة منتج",
      tr: "Ürün Ekle",
    },

    "Add First Product": {
      fr: "Ajouter le premier produit",
      de: "Erstes Produkt hinzufügen",
      id: "Tambah Produk Pertama",
      th: "เพิ่มสินค้ารายการแรก",
      vi: "Thêm sản phẩm đầu tiên",
      nl: "Eerste product toevoegen",
      es: "Añadir el primer producto",
      pt: "Adicionar o primeiro produto",
      ar: "إضافة المنتج الأول",
      tr: "İlk Ürünü Ekle",
    },

    "Add New Staff": {
      fr: "Ajouter un membre du personnel",
      de: "Mitarbeiter hinzufügen",
      id: "Tambah Staf Baru",
      th: "เพิ่มพนักงานใหม่",
      vi: "Thêm nhân viên mới",
      nl: "Nieuwe medewerker toevoegen",
      es: "Añadir personal",
      pt: "Adicionar funcionário",
      ar: "إضافة موظف جديد",
      tr: "Yeni Personel Ekle",
    },

    "New Sale": {
      fr: "Nouvelle vente",
      de: "Neuer Verkauf",
      id: "Penjualan Baru",
      th: "การขายใหม่",
      vi: "Đơn bán hàng mới",
      nl: "Nieuwe verkoop",
      es: "Nueva venta",
      pt: "Nova venda",
      ar: "عملية بيع جديدة",
      tr: "Yeni Satış",
    },

    "Start Selling": {
      fr: "Commencer à vendre",
      de: "Verkauf starten",
      id: "Mulai Berjualan",
      th: "เริ่มขาย",
      vi: "Bắt đầu bán hàng",
      nl: "Begin met verkopen",
      es: "Empezar a vender",
      pt: "Começar a vender",
      ar: "ابدأ البيع",
      tr: "Satışa Başla",
    },

    "Create First Outlet": {
      fr: "Créer le premier point de vente",
      de: "Erste Filiale erstellen",
      id: "Buat Gerai Pertama",
      th: "สร้างสาขาแรก",
      vi: "Tạo cửa hàng đầu tiên",
      nl: "Eerste vestiging aanmaken",
      es: "Crear la primera tienda",
      pt: "Criar a primeira loja",
      ar: "إنشاء الفرع الأول",
      tr: "İlk Şubeyi Oluştur",
    },

    "Create your first physical branch to pair terminals and assign cashiers.":
      {
        fr: "Créez votre premier point de vente pour associer des terminaux et affecter des caissiers.",
        de: "Erstellen Sie Ihre erste Filiale, um Terminals zu koppeln und Kassenkräfte zuzuweisen.",
        id: "Buat gerai fisik pertama untuk memasangkan terminal dan menetapkan kasir.",
        th: "สร้างสาขาแรกเพื่อจับคู่เครื่องและกำหนดแคชเชียร์",
        vi: "Tạo cửa hàng đầu tiên để ghép nối thiết bị và phân công thu ngân.",
        nl: "Maak uw eerste vestiging aan om terminals te koppelen en kassamedewerkers toe te wijzen.",
        es: "Crea tu primera tienda para vincular terminales y asignar cajeros.",
        pt: "Crie sua primeira loja para conectar terminais e atribuir caixas.",
        ar: "أنشئ فرعك الأول لإقران الأجهزة وتعيين أمناء الصندوق.",
        tr: "Terminalleri eşleştirmek ve kasiyer atamak için ilk şubenizi oluşturun.",
      },

    "Create Outlet First": {
      fr: "Créez d’abord un point de vente",
      de: "Erstellen Sie zuerst eine Filiale",
      id: "Buat Gerai Terlebih Dahulu",
      th: "สร้างสาขาก่อน",
      vi: "Tạo cửa hàng trước",
      nl: "Maak eerst een vestiging aan",
      es: "Crea primero una tienda",
      pt: "Crie uma loja primeiro",
      ar: "أنشئ فرعًا أولاً",
      tr: "Önce Bir Şube Oluşturun",
    },

    "Save Settings": {
      fr: "Enregistrer les paramètres",
      de: "Einstellungen speichern",
      id: "Simpan Pengaturan",
      th: "บันทึกการตั้งค่า",
      vi: "Lưu cài đặt",
      nl: "Instellingen opslaan",
      es: "Guardar configuración",
      pt: "Salvar configurações",
      ar: "حفظ الإعدادات",
      tr: "Ayarları Kaydet",
    },

    "Save Product": {
      fr: "Enregistrer le produit",
      de: "Produkt speichern",
      id: "Simpan Produk",
      th: "บันทึกสินค้า",
      vi: "Lưu sản phẩm",
      nl: "Product opslaan",
      es: "Guardar producto",
      pt: "Salvar produto",
      ar: "حفظ المنتج",
      tr: "Ürünü Kaydet",
    },

    "Record Expense": {
      fr: "Enregistrer une dépense",
      de: "Ausgabe erfassen",
      id: "Catat Pengeluaran",
      th: "บันทึกค่าใช้จ่าย",
      vi: "Ghi nhận chi phí",
      nl: "Uitgave registreren",
      es: "Registrar gasto",
      pt: "Registrar despesa",
      ar: "تسجيل مصروف",
      tr: "Gider Kaydet",
    },

    "Expense Records": {
      fr: "Registre des dépenses",
      de: "Ausgabenübersicht",
      id: "Catatan Pengeluaran",
      th: "บันทึกค่าใช้จ่าย",
      vi: "Danh sách chi phí",
      nl: "Uitgavenoverzicht",
      es: "Registro de gastos",
      pt: "Registro de despesas",
      ar: "سجل المصروفات",
      tr: "Gider Kayıtları",
    },

    "Business Profile": {
      fr: "Profil de l’entreprise",
      de: "Unternehmensprofil",
      id: "Profil Bisnis",
      th: "โปรไฟล์ธุรกิจ",
      vi: "Hồ sơ doanh nghiệp",
      nl: "Bedrijfsprofiel",
      es: "Perfil de la empresa",
      pt: "Perfil da empresa",
      ar: "الملف التجاري",
      tr: "İşletme Profili",
    },

    "Tax & Currency": {
      fr: "Taxes et devise",
      de: "Steuern und Währung",
      id: "Pajak & Mata Uang",
      th: "ภาษีและสกุลเงิน",
      vi: "Thuế và tiền tệ",
      nl: "Belasting en valuta",
      es: "Impuestos y moneda",
      pt: "Impostos e moeda",
      ar: "الضرائب والعملة",
      tr: "Vergi ve Para Birimi",
    },

    "Today's Revenue": {
      fr: "Chiffre d’affaires du jour",
      de: "Heutiger Umsatz",
      id: "Pendapatan Hari Ini",
      th: "รายรับวันนี้",
      vi: "Doanh thu hôm nay",
      nl: "Omzet vandaag",
      es: "Ingresos de hoy",
      pt: "Receita de hoje",
      ar: "إيرادات اليوم",
      tr: "Bugünkü Gelir",
    },

    "Today's Sales": {
      fr: "Ventes du jour",
      de: "Heutige Verkäufe",
      id: "Penjualan Hari Ini",
      th: "ยอดขายวันนี้",
      vi: "Doanh số hôm nay",
      nl: "Verkopen vandaag",
      es: "Ventas de hoy",
      pt: "Vendas de hoje",
      ar: "مبيعات اليوم",
      tr: "Bugünkü Satışlar",
    },

    "Total Customers": {
      fr: "Nombre total de clients",
      de: "Kunden insgesamt",
      id: "Total Pelanggan",
      th: "ลูกค้าทั้งหมด",
      vi: "Tổng số khách hàng",
      nl: "Totaal aantal klanten",
      es: "Total de clientes",
      pt: "Total de clientes",
      ar: "إجمالي العملاء",
      tr: "Toplam Müşteri",
    },

    "Total Products": {
      fr: "Nombre total de produits",
      de: "Produkte insgesamt",
      id: "Total Produk",
      th: "สินค้าทั้งหมด",
      vi: "Tổng số sản phẩm",
      nl: "Totaal aantal producten",
      es: "Total de productos",
      pt: "Total de produtos",
      ar: "إجمالي المنتجات",
      tr: "Toplam Ürün",
    },

    "Today's Expenses": {
      fr: "Dépenses du jour",
      de: "Heutige Ausgaben",
      id: "Pengeluaran Hari Ini",
      th: "ค่าใช้จ่ายวันนี้",
      vi: "Chi phí hôm nay",
      nl: "Uitgaven vandaag",
      es: "Gastos de hoy",
      pt: "Despesas de hoje",
      ar: "مصروفات اليوم",
      tr: "Bugünkü Giderler",
    },

    "Active Outlets": {
      fr: "Points de vente actifs",
      de: "Aktive Filialen",
      id: "Gerai Aktif",
      th: "สาขาที่ใช้งาน",
      vi: "Cửa hàng đang hoạt động",
      nl: "Actieve vestigingen",
      es: "Tiendas activas",
      pt: "Lojas ativas",
      ar: "الفروع النشطة",
      tr: "Aktif Şubeler",
    },

    "Monthly Revenue": {
      fr: "Chiffre d’affaires mensuel",
      de: "Monatsumsatz",
      id: "Pendapatan Bulanan",
      th: "รายรับรายเดือน",
      vi: "Doanh thu tháng",
      nl: "Maandelijkse omzet",
      es: "Ingresos mensuales",
      pt: "Receita mensal",
      ar: "الإيرادات الشهرية",
      tr: "Aylık Gelir",
    },

    "Monthly Expenses": {
      fr: "Dépenses mensuelles",
      de: "Monatliche Ausgaben",
      id: "Pengeluaran Bulanan",
      th: "ค่าใช้จ่ายรายเดือน",
      vi: "Chi phí tháng",
      nl: "Maandelijkse uitgaven",
      es: "Gastos mensuales",
      pt: "Despesas mensais",
      ar: "المصروفات الشهرية",
      tr: "Aylık Giderler",
    },

    "Avg Order Value": {
      fr: "Valeur moyenne des commandes",
      de: "Durchschnittlicher Bestellwert",
      id: "Rata-rata Nilai Pesanan",
      th: "มูลค่าเฉลี่ยต่อคำสั่งซื้อ",
      vi: "Giá trị đơn hàng trung bình",
      nl: "Gemiddelde bestelwaarde",
      es: "Valor medio del pedido",
      pt: "Valor médio do pedido",
      ar: "متوسط قيمة الطلب",
      tr: "Ortalama Sipariş Tutarı",
    },

    "Net Profit": {
      fr: "Bénéfice net",
      de: "Nettogewinn",
      id: "Laba Bersih",
      th: "กำไรสุทธิ",
      vi: "Lợi nhuận ròng",
      nl: "Nettowinst",
      es: "Beneficio neto",
      pt: "Lucro líquido",
      ar: "صافي الربح",
      tr: "Net Kâr",
    },

    "No staff members yet": {
      fr: "Aucun membre du personnel pour le moment",
      de: "Noch keine Mitarbeiter vorhanden",
      id: "Belum ada staf",
      th: "ยังไม่มีพนักงาน",
      vi: "Chưa có nhân viên",
      nl: "Nog geen medewerkers",
      es: "Aún no hay personal",
      pt: "Ainda não há funcionários",
      ar: "لا يوجد موظفون بعد",
      tr: "Henüz personel yok",
    },

    "No outlets created yet.": {
      fr: "Aucun point de vente créé pour le moment.",
      de: "Noch keine Filialen erstellt.",
      id: "Belum ada gerai yang dibuat.",
      th: "ยังไม่ได้สร้างสาขา",
      vi: "Chưa tạo cửa hàng nào.",
      nl: "Er zijn nog geen vestigingen aangemaakt.",
      es: "Aún no se han creado tiendas.",
      pt: "Ainda não há lojas criadas.",
      ar: "لم يتم إنشاء أي فروع بعد.",
      tr: "Henüz şube oluşturulmadı.",
    },

    "No sales found within the permitted timeframe.": {
      fr: "Aucune vente trouvée dans la période autorisée.",
      de: "Im zulässigen Zeitraum wurden keine Verkäufe gefunden.",
      id: "Tidak ada penjualan dalam rentang waktu yang diizinkan.",
      th: "ไม่พบยอดขายในช่วงเวลาที่กำหนด",
      vi: "Không tìm thấy giao dịch bán hàng trong khoảng thời gian cho phép.",
      nl: "Geen verkopen gevonden binnen de toegestane periode.",
      es: "No se encontraron ventas en el periodo permitido.",
      pt: "Nenhuma venda encontrada no período permitido.",
      ar: "لم يتم العثور على مبيعات خلال الفترة المسموح بها.",
      tr: "İzin verilen zaman aralığında satış bulunamadı.",
    },

    "Subscription & Billing": {
      fr: "Abonnement et facturation",
      de: "Abonnement und Abrechnung",
      id: "Langganan & Tagihan",
      th: "การสมัครสมาชิกและการเรียกเก็บเงิน",
      vi: "Gói đăng ký và thanh toán",
      nl: "Abonnement en facturering",
      es: "Suscripción y facturación",
      pt: "Assinatura e cobrança",
      ar: "الاشتراك والفوترة",
      tr: "Abonelik ve Faturalandırma",
    },

    "Outlet Settings": {
      fr: "Paramètres du point de vente",
      de: "Filialeinstellungen",
      id: "Pengaturan Gerai",
      th: "การตั้งค่าสาขา",
      vi: "Cài đặt cửa hàng",
      nl: "Vestigingsinstellingen",
      es: "Configuración de la tienda",
      pt: "Configurações da loja",
      ar: "إعدادات الفرع",
      tr: "Şube Ayarları",
    },

    "Outlet performance — current month": {
      fr: "Performances du point de vente — mois en cours",
      de: "Filialleistung — aktueller Monat",
      id: "Kinerja gerai — bulan ini",
      th: "ผลการดำเนินงานสาขา — เดือนนี้",
      vi: "Hiệu quả cửa hàng — tháng hiện tại",
      nl: "Vestigingsprestaties — huidige maand",
      es: "Rendimiento de la tienda — mes actual",
      pt: "Desempenho da loja — mês atual",
      ar: "أداء الفرع — الشهر الحالي",
      tr: "Şube Performansı — Bu Ay",
    },

    "Business performance overview": {
      fr: "Vue d’ensemble des performances de l’entreprise",
      de: "Übersicht der Unternehmensleistung",
      id: "Ringkasan kinerja bisnis",
      th: "ภาพรวมผลการดำเนินงานของธุรกิจ",
      vi: "Tổng quan hiệu quả kinh doanh",
      nl: "Overzicht van bedrijfsprestaties",
      es: "Resumen del rendimiento empresarial",
      pt: "Visão geral do desempenho da empresa",
      ar: "نظرة عامة على أداء النشاط التجاري",
      tr: "İşletme Performansına Genel Bakış",
    },

    "Merchant Management": {
      fr: "Gestion des marchands",
      de: "Händlerverwaltung",
      id: "Manajemen Pedagang",
      th: "การจัดการผู้ค้า",
      vi: "Quản lý người bán",
      nl: "Handelaarsbeheer",
      es: "Gestión de comerciantes",
      pt: "Gestão de comerciantes",
      ar: "إدارة التجار",
      tr: "Satıcı Yönetimi",
    },

    "SaaS Billing Dashboard": {
      fr: "Tableau de bord de facturation SaaS",
      de: "SaaS-Abrechnungsdashboard",
      id: "Dasbor Tagihan SaaS",
      th: "แดชบอร์ดการเรียกเก็บเงิน SaaS",
      vi: "Bảng điều khiển thanh toán SaaS",
      nl: "SaaS-factureringsoverzicht",
      es: "Panel de facturación SaaS",
      pt: "Painel de cobrança SaaS",
      ar: "لوحة فوترة SaaS",
      tr: "SaaS Faturalandırma Paneli",
    },

    "Platform Admin": {
      fr: "Administration de la plateforme",
      de: "Plattformverwaltung",
      id: "Admin Platform",
      th: "ผู้ดูแลแพลตฟอร์ม",
      vi: "Quản trị nền tảng",
      nl: "Platformbeheerder",
      es: "Administrador de la plataforma",
      pt: "Administrador da plataforma",
      ar: "مسؤول المنصة",
      tr: "Platform Yöneticisi",
    },

    "Secure merchant management access": {
      fr: "Accès sécurisé à la gestion des marchands",
      de: "Sicherer Zugriff auf die Händlerverwaltung",
      id: "Akses aman ke manajemen pedagang",
      th: "การเข้าถึงการจัดการผู้ค้าอย่างปลอดภัย",
      vi: "Truy cập quản lý người bán an toàn",
      nl: "Beveiligde toegang tot handelaarsbeheer",
      es: "Acceso seguro a la gestión de comerciantes",
      pt: "Acesso seguro à gestão de comerciantes",
      ar: "وصول آمن لإدارة التجار",
      tr: "Satıcı yönetimine güvenli erişim",
    },

    "Sign in securely": {
      fr: "Se connecter en toute sécurité",
      de: "Sicher anmelden",
      id: "Masuk dengan aman",
      th: "เข้าสู่ระบบอย่างปลอดภัย",
      vi: "Đăng nhập an toàn",
      nl: "Veilig aanmelden",
      es: "Iniciar sesión de forma segura",
      pt: "Entrar com segurança",
      ar: "تسجيل الدخول بأمان",
      tr: "Güvenli Giriş Yap",
    },

    "Billing dashboard": {
      fr: "Tableau de bord de facturation",
      de: "Abrechnungsdashboard",
      id: "Dasbor Tagihan",
      th: "แดชบอร์ดการเรียกเก็บเงิน",
      vi: "Bảng điều khiển thanh toán",
      nl: "Factureringsoverzicht",
      es: "Panel de facturación",
      pt: "Painel de cobrança",
      ar: "لوحة الفوترة",
      tr: "Faturalandırma Paneli",
    },

    "Merchant approvals": {
      fr: "Approbations des marchands",
      de: "Händlerfreigaben",
      id: "Persetujuan Pedagang",
      th: "การอนุมัติผู้ค้า",
      vi: "Phê duyệt người bán",
      nl: "Goedkeuringen van handelaren",
      es: "Aprobaciones de comerciantes",
      pt: "Aprovações de comerciantes",
      ar: "موافقات التجار",
      tr: "Satıcı Onayları",
    },

    "Active Accounts": {
      fr: "Comptes actifs",
      de: "Aktive Konten",
      id: "Akun Aktif",
      th: "บัญชีที่ใช้งาน",
      vi: "Tài khoản đang hoạt động",
      nl: "Actieve accounts",
      es: "Cuentas activas",
      pt: "Contas ativas",
      ar: "الحسابات النشطة",
      tr: "Aktif Hesaplar",
    },

    "Pending Approvals": {
      fr: "Approbations en attente",
      de: "Ausstehende Freigaben",
      id: "Persetujuan Tertunda",
      th: "การอนุมัติที่รอดำเนินการ",
      vi: "Phê duyệt đang chờ",
      nl: "Openstaande goedkeuringen",
      es: "Aprobaciones pendientes",
      pt: "Aprovações pendentes",
      ar: "الموافقات المعلقة",
      tr: "Bekleyen Onaylar",
    },

    "Rejected Users": {
      fr: "Utilisateurs refusés",
      de: "Abgelehnte Nutzer",
      id: "Pengguna Ditolak",
      th: "ผู้ใช้ที่ถูกปฏิเสธ",
      vi: "Người dùng bị từ chối",
      nl: "Afgewezen gebruikers",
      es: "Usuarios rechazados",
      pt: "Usuários rejeitados",
      ar: "المستخدمون المرفوضون",
      tr: "Reddedilen Kullanıcılar",
    },

    "Total Merchants": {
      fr: "Nombre total de marchands",
      de: "Händler insgesamt",
      id: "Total Pedagang",
      th: "ผู้ค้าทั้งหมด",
      vi: "Tổng số người bán",
      nl: "Totaal aantal handelaren",
      es: "Total de comerciantes",
      pt: "Total de comerciantes",
      ar: "إجمالي التجار",
      tr: "Toplam Satıcı",
    },

    "Clear filters": {
      fr: "Effacer les filtres",
      de: "Filter zurücksetzen",
      id: "Hapus Filter",
      th: "ล้างตัวกรอง",
      vi: "Xóa bộ lọc",
      nl: "Filters wissen",
      es: "Borrar filtros",
      pt: "Limpar filtros",
      ar: "مسح عوامل التصفية",
      tr: "Filtreleri Temizle",
    },

    "Search customers...": {
      fr: "Rechercher des clients…",
      de: "Kunden suchen…",
      id: "Cari pelanggan...",
      th: "ค้นหาลูกค้า...",
      vi: "Tìm khách hàng...",
      nl: "Klanten zoeken...",
      es: "Buscar clientes...",
      pt: "Buscar clientes...",
      ar: "ابحث عن العملاء...",
      tr: "Müşteri ara...",
    },

    "Search products...": {
      fr: "Rechercher des produits…",
      de: "Produkte suchen…",
      id: "Cari produk...",
      th: "ค้นหาสินค้า...",
      vi: "Tìm sản phẩm...",
      nl: "Producten zoeken...",
      es: "Buscar productos...",
      pt: "Buscar produtos...",
      ar: "ابحث عن المنتجات...",
      tr: "Ürün ara...",
    },

    "Business Name": {
      fr: "Nom de l’entreprise",
      de: "Unternehmensname",
      id: "Nama Bisnis",
      th: "ชื่อธุรกิจ",
      vi: "Tên doanh nghiệp",
      nl: "Bedrijfsnaam",
      es: "Nombre de la empresa",
      pt: "Nome da empresa",
      ar: "اسم النشاط التجاري",
      tr: "İşletme Adı",
    },

    "Email Address": {
      fr: "Adresse e-mail",
      de: "E-Mail-Adresse",
      id: "Alamat Email",
      th: "ที่อยู่อีเมล",
      vi: "Địa chỉ email",
      nl: "E-mailadres",
      es: "Correo electrónico",
      pt: "Endereço de e-mail",
      ar: "عنوان البريد الإلكتروني",
      tr: "E-posta Adresi",
    },

    "Phone Number": {
      fr: "Numéro de téléphone",
      de: "Telefonnummer",
      id: "Nomor Telepon",
      th: "หมายเลขโทรศัพท์",
      vi: "Số điện thoại",
      nl: "Telefoonnummer",
      es: "Número de teléfono",
      pt: "Número de telefone",
      ar: "رقم الهاتف",
      tr: "Telefon Numarası",
    },

    "Full Name": {
      fr: "Nom complet",
      de: "Vollständiger Name",
      id: "Nama Lengkap",
      th: "ชื่อเต็ม",
      vi: "Họ và tên",
      nl: "Volledige naam",
      es: "Nombre completo",
      pt: "Nome completo",
      ar: "الاسم الكامل",
      tr: "Ad Soyad",
    },

    "Owner Name": {
      fr: "Nom du propriétaire",
      de: "Name des Inhabers",
      id: "Nama Pemilik",
      th: "ชื่อเจ้าของ",
      vi: "Tên chủ sở hữu",
      nl: "Naam eigenaar",
      es: "Nombre del propietario",
      pt: "Nome do proprietário",
      ar: "اسم المالك",
      tr: "İşletme Sahibi",
    },

    "Product Name": {
      fr: "Nom du produit",
      de: "Produktname",
      id: "Nama Produk",
      th: "ชื่อสินค้า",
      vi: "Tên sản phẩm",
      nl: "Productnaam",
      es: "Nombre del producto",
      pt: "Nome do produto",
      ar: "اسم المنتج",
      tr: "Ürün Adı",
    },

    "Description (optional)": {
      fr: "Description (facultative)",
      de: "Beschreibung (optional)",
      id: "Deskripsi (opsional)",
      th: "คำอธิบาย (ไม่บังคับ)",
      vi: "Mô tả (không bắt buộc)",
      nl: "Beschrijving (optioneel)",
      es: "Descripción (opcional)",
      pt: "Descrição (opcional)",
      ar: "الوصف (اختياري)",
      tr: "Açıklama (isteğe bağlı)",
    },

    "Address (optional)": {
      fr: "Adresse (facultative)",
      de: "Adresse (optional)",
      id: "Alamat (opsional)",
      th: "ที่อยู่ (ไม่บังคับ)",
      vi: "Địa chỉ (không bắt buộc)",
      nl: "Adres (optioneel)",
      es: "Dirección (opcional)",
      pt: "Endereço (opcional)",
      ar: "العنوان (اختياري)",
      tr: "Adres (isteğe bağlı)",
    },

    "Phone (optional)": {
      fr: "Téléphone (facultatif)",
      de: "Telefon (optional)",
      id: "Telepon (opsional)",
      th: "โทรศัพท์ (ไม่บังคับ)",
      vi: "Điện thoại (không bắt buộc)",
      nl: "Telefoon (optioneel)",
      es: "Teléfono (opcional)",
      pt: "Telefone (opcional)",
      ar: "الهاتف (اختياري)",
      tr: "Telefon (isteğe bağlı)",
    },

    "Opening Stock": {
      fr: "Stock initial",
      de: "Anfangsbestand",
      id: "Stok Awal",
      th: "สต็อกเริ่มต้น",
      vi: "Tồn kho ban đầu",
      nl: "Beginvoorraad",
      es: "Inventario inicial",
      pt: "Estoque inicial",
      ar: "المخزون الافتتاحي",
      tr: "Açılış Stoku",
    },

    "Low Stock Alert": {
      fr: "Alerte de stock faible",
      de: "Meldebestand",
      id: "Peringatan Stok Menipis",
      th: "แจ้งเตือนสินค้าใกล้หมด",
      vi: "Cảnh báo sắp hết hàng",
      nl: "Waarschuwing lage voorraad",
      es: "Alerta de existencias bajas",
      pt: "Alerta de estoque baixo",
      ar: "تنبيه انخفاض المخزون",
      tr: "Düşük Stok Uyarısı",
    },

    "Current stock:": {
      fr: "Stock actuel :",
      de: "Aktueller Bestand:",
      id: "Stok saat ini:",
      th: "สต็อกปัจจุบัน:",
      vi: "Tồn kho hiện tại:",
      nl: "Huidige voorraad:",
      es: "Existencias actuales:",
      pt: "Estoque atual:",
      ar: "المخزون الحالي:",
      tr: "Mevcut Stok:",
    },

    "Manage Categories": {
      fr: "Gérer les catégories",
      de: "Kategorien verwalten",
      id: "Kelola Kategori",
      th: "จัดการหมวดหมู่",
      vi: "Quản lý danh mục",
      nl: "Categorieën beheren",
      es: "Administrar categorías",
      pt: "Gerenciar categorias",
      ar: "إدارة الفئات",
      tr: "Kategorileri Yönet",
    },

    "Active (visible in POS)": {
      fr: "Actif (visible dans la caisse)",
      de: "Aktiv (im Kassensystem sichtbar)",
      id: "Aktif (terlihat di POS)",
      th: "ใช้งาน (แสดงใน POS)",
      vi: "Đang hoạt động (hiển thị trên POS)",
      nl: "Actief (zichtbaar in POS)",
      es: "Activo (visible en el POS)",
      pt: "Ativo (visível no POS)",
      ar: "نشط (ظاهر في نقطة البيع)",
      tr: "Etkin (POS'ta görünür)",
    },

    "Amount Due": {
      fr: "Montant dû",
      de: "Fälliger Betrag",
      id: "Jumlah Tagihan",
      th: "ยอดที่ต้องชำระ",
      vi: "Số tiền phải trả",
      nl: "Verschuldigd bedrag",
      es: "Importe adeudado",
      pt: "Valor devido",
      ar: "المبلغ المستحق",
      tr: "Ödenecek Tutar",
    },

    "Amount Tendered": {
      fr: "Montant reçu",
      de: "Erhaltener Betrag",
      id: "Jumlah Dibayarkan",
      th: "จำนวนเงินที่รับ",
      vi: "Số tiền khách đưa",
      nl: "Ontvangen bedrag",
      es: "Importe recibido",
      pt: "Valor recebido",
      ar: "المبلغ المستلم",
      tr: "Alınan Tutar",
    },

    "Payment Method": {
      fr: "Mode de paiement",
      de: "Zahlungsart",
      id: "Metode Pembayaran",
      th: "วิธีการชำระเงิน",
      vi: "Phương thức thanh toán",
      nl: "Betaalmethode",
      es: "Método de pago",
      pt: "Forma de pagamento",
      ar: "طريقة الدفع",
      tr: "Ödeme Yöntemi",
    },

    "Cart is empty": {
      fr: "Le panier est vide",
      de: "Der Warenkorb ist leer",
      id: "Keranjang kosong",
      th: "ตะกร้าว่างเปล่า",
      vi: "Giỏ hàng đang trống",
      nl: "De winkelwagen is leeg",
      es: "El carrito está vacío",
      pt: "O carrinho está vazio",
      ar: "السلة فارغة",
      tr: "Sepet boş",
    },

    "Confirm Sale": {
      fr: "Confirmer la vente",
      de: "Verkauf bestätigen",
      id: "Konfirmasi Penjualan",
      th: "ยืนยันการขาย",
      vi: "Xác nhận bán hàng",
      nl: "Verkoop bevestigen",
      es: "Confirmar venta",
      pt: "Confirmar venda",
      ar: "تأكيد البيع",
      tr: "Satışı Onayla",
    },

    "Pay Now": {
      fr: "Payer maintenant",
      de: "Jetzt bezahlen",
      id: "Bayar Sekarang",
      th: "ชำระเงินตอนนี้",
      vi: "Thanh toán ngay",
      nl: "Nu betalen",
      es: "Pagar ahora",
      pt: "Pagar agora",
      ar: "ادفع الآن",
      tr: "Şimdi Öde",
    },

    "Sale Receipt": {
      fr: "Reçu de vente",
      de: "Verkaufsbeleg",
      id: "Struk Penjualan",
      th: "ใบเสร็จการขาย",
      vi: "Hóa đơn bán hàng",
      nl: "Verkoopbon",
      es: "Recibo de venta",
      pt: "Recibo de venda",
      ar: "إيصال البيع",
      tr: "Satış Makbuzu",
    },

    "From date": {
      fr: "Date de début",
      de: "Startdatum",
      id: "Dari tanggal",
      th: "ตั้งแต่วันที่",
      vi: "Từ ngày",
      nl: "Vanaf datum",
      es: "Desde la fecha",
      pt: "A partir da data",
      ar: "من تاريخ",
      tr: "Başlangıç tarihi",
    },

    "To date": {
      fr: "Date de fin",
      de: "Enddatum",
      id: "Sampai tanggal",
      th: "ถึงวันที่",
      vi: "Đến ngày",
      nl: "Tot datum",
      es: "Hasta la fecha",
      pt: "Até a data",
      ar: "إلى تاريخ",
      tr: "Bitiş tarihi",
    },

    "Print / PDF": {
      fr: "Imprimer / PDF",
      de: "Drucken / PDF",
      id: "Cetak / PDF",
      th: "พิมพ์ / PDF",
      vi: "In / PDF",
      nl: "Afdrukken / PDF",
      es: "Imprimir / PDF",
      pt: "Imprimir / PDF",
      ar: "طباعة / PDF",
      tr: "Yazdır / PDF",
    },

    "Export CSV": {
      fr: "Exporter en CSV",
      de: "CSV exportieren",
      id: "Ekspor CSV",
      th: "ส่งออก CSV",
      vi: "Xuất CSV",
      nl: "CSV exporteren",
      es: "Exportar CSV",
      pt: "Exportar CSV",
      ar: "تصدير CSV",
      tr: "CSV Dışa Aktar",
    },

    "Export PDF": {
      fr: "Exporter en PDF",
      de: "PDF exportieren",
      id: "Ekspor PDF",
      th: "ส่งออก PDF",
      vi: "Xuất PDF",
      nl: "PDF exporteren",
      es: "Exportar PDF",
      pt: "Exportar PDF",
      ar: "تصدير PDF",
      tr: "PDF Dışa Aktar",
    },

    "Clear Synced Local Data": {
      fr: "Effacer les données locales synchronisées",
      de: "Synchronisierte lokale Daten löschen",
      id: "Hapus Data Lokal Tersinkron",
      th: "ลบข้อมูลในเครื่องที่ซิงค์แล้ว",
      vi: "Xóa dữ liệu cục bộ đã đồng bộ",
      nl: "Gesynchroniseerde lokale gegevens wissen",
      es: "Borrar datos locales sincronizados",
      pt: "Limpar dados locais sincronizados",
      ar: "مسح البيانات المحلية المتزامنة",
      tr: "Eşitlenen Yerel Verileri Temizle",
    },

    "Offline Data Management": {
      fr: "Gestion des données hors ligne",
      de: "Offline-Datenverwaltung",
      id: "Pengelolaan Data Offline",
      th: "การจัดการข้อมูลออฟไลน์",
      vi: "Quản lý dữ liệu ngoại tuyến",
      nl: "Offline gegevensbeheer",
      es: "Gestión de datos sin conexión",
      pt: "Gerenciamento de dados offline",
      ar: "إدارة البيانات دون اتصال",
      tr: "Çevrimdışı Veri Yönetimi",
    },

    "Outlet Info": {
      fr: "Informations du point de vente",
      de: "Filialinformationen",
      id: "Info Gerai",
      th: "ข้อมูลสาขา",
      vi: "Thông tin cửa hàng",
      nl: "Vestigingsinformatie",
      es: "Información de la tienda",
      pt: "Informações da loja",
      ar: "معلومات الفرع",
      tr: "Şube Bilgileri",
    },

    "Sync Now": {
      fr: "Synchroniser maintenant",
      de: "Jetzt synchronisieren",
      id: "Sinkronkan Sekarang",
      th: "ซิงค์ตอนนี้",
      vi: "Đồng bộ ngay",
      nl: "Nu synchroniseren",
      es: "Sincronizar ahora",
      pt: "Sincronizar agora",
      ar: "زامن الآن",
      tr: "Şimdi Eşitle",
    },

    "Sync Status": {
      fr: "État de la synchronisation",
      de: "Synchronisierungsstatus",
      id: "Status Sinkronisasi",
      th: "สถานะการซิงค์",
      vi: "Trạng thái đồng bộ",
      nl: "Synchronisatiestatus",
      es: "Estado de sincronización",
      pt: "Status da sincronização",
      ar: "حالة المزامنة",
      tr: "Eşitleme Durumu",
    },

    "Search name or email...": {
      fr: "Rechercher un nom ou un e-mail…",
      de: "Name oder E-Mail suchen…",
      id: "Cari nama atau email...",
      th: "ค้นหาชื่อหรืออีเมล...",
      vi: "Tìm tên hoặc email...",
      nl: "Zoek op naam of e-mail…",
      es: "Buscar nombre o correo...",
      pt: "Buscar nome ou e-mail...",
      ar: "ابحث بالاسم أو البريد الإلكتروني...",
      tr: "Ad veya e-posta ara...",
    },

    "No merchants found matching the filter criteria.": {
      fr: "Aucun marchand ne correspond aux critères de filtre.",
      de: "Keine Händler entsprechen den Filterkriterien.",
      id: "Tidak ada pedagang yang sesuai dengan filter.",
      th: "ไม่พบผู้ค้าที่ตรงกับตัวกรอง",
      vi: "Không tìm thấy người bán phù hợp với bộ lọc.",
      nl: "Geen handelaren gevonden die aan de filtercriteria voldoen.",
      es: "No se encontraron comerciantes que coincidan con los filtros.",
      pt: "Nenhum comerciante corresponde aos filtros.",
      ar: "لم يتم العثور على تجار يطابقون معايير التصفية.",
      tr: "Filtre ölçütleriyle eşleşen satıcı bulunamadı.",
    },

    "Loading merchants…": {
      fr: "Chargement des marchands…",
      de: "Händler werden geladen…",
      id: "Memuat pedagang…",
      th: "กำลังโหลดข้อมูลผู้ค้า…",
      vi: "Đang tải người bán…",
      nl: "Handelaren laden…",
      es: "Cargando comerciantes…",
      pt: "Carregando comerciantes…",
      ar: "جارٍ تحميل التجار…",
      tr: "Satıcılar yükleniyor…",
    },

    "All Categories": {
      fr: "Toutes les catégories",
      de: "Alle Kategorien",
      id: "Semua Kategori",
      th: "ทุกหมวดหมู่",
      vi: "Tất cả danh mục",
      nl: "Alle categorieën",
      es: "Todas las categorías",
      pt: "Todas as categorias",
      ar: "جميع الفئات",
      tr: "Tüm Kategoriler",
    },

    "Search by name or phone...": {
      fr: "Rechercher par nom ou téléphone…",
      de: "Nach Name oder Telefonnummer suchen…",
      id: "Cari berdasarkan nama atau telepon...",
      th: "ค้นหาด้วยชื่อหรือโทรศัพท์...",
      vi: "Tìm theo tên hoặc số điện thoại...",
      nl: "Zoeken op naam of telefoonnummer…",
      es: "Buscar por nombre o teléfono...",
      pt: "Buscar por nome ou telefone...",
      ar: "ابحث بالاسم أو رقم الهاتف...",
      tr: "Ad veya telefonla ara...",
    },

    "Search receipt or customer...": {
      fr: "Rechercher un reçu ou un client…",
      de: "Beleg oder Kunden suchen…",
      id: "Cari struk atau pelanggan...",
      th: "ค้นหาใบเสร็จหรือลูกค้า...",
      vi: "Tìm hóa đơn hoặc khách hàng...",
      nl: "Zoek bon of klant…",
      es: "Buscar recibo o cliente...",
      pt: "Buscar recibo ou cliente...",
      ar: "ابحث عن إيصال أو عميل...",
      tr: "Fiş veya müşteri ara...",
    },

    "Global discount %": {
      fr: "Remise globale %",
      de: "Gesamtrabatt %",
      id: "Diskon Global %",
      th: "ส่วนลดรวม %",
      vi: "Giảm giá toàn đơn %",
      nl: "Totale korting %",
      es: "Descuento global %",
      pt: "Desconto geral %",
      ar: "الخصم الإجمالي %",
      tr: "Genel İndirim %",
    },

    "Today's Transactions": {
      fr: "Transactions du jour",
      de: "Heutige Transaktionen",
      id: "Transaksi Hari Ini",
      th: "ธุรกรรมวันนี้",
      vi: "Giao dịch hôm nay",
      nl: "Transacties vandaag",
      es: "Transacciones de hoy",
      pt: "Transações de hoje",
      ar: "معاملات اليوم",
      tr: "Bugünkü İşlemler",
    },

    "Low Stock Alerts": {
      fr: "Alertes de stock faible",
      de: "Warnungen bei niedrigem Bestand",
      id: "Peringatan Stok Menipis",
      th: "การแจ้งเตือนสินค้าใกล้หมด",
      vi: "Cảnh báo sắp hết hàng",
      nl: "Meldingen lage voorraad",
      es: "Alertas de existencias bajas",
      pt: "Alertas de estoque baixo",
      ar: "تنبيهات انخفاض المخزون",
      tr: "Düşük Stok Uyarıları",
    },

    "All products well stocked.": {
      fr: "Tous les produits sont suffisamment approvisionnés.",
      de: "Alle Produkte sind ausreichend vorrätig.",
      id: "Stok semua produk mencukupi.",
      th: "สินค้าทั้งหมดมีสต็อกเพียงพอ",
      vi: "Tất cả sản phẩm đều đủ hàng.",
      nl: "Alle producten zijn goed op voorraad.",
      es: "Todos los productos tienen existencias suficientes.",
      pt: "Todos os produtos estão bem abastecidos.",
      ar: "جميع المنتجات متوفرة بمخزون كافٍ.",
      tr: "Tüm ürünlerin stoğu yeterli.",
    },
  }

const additionalPageTextTranslations: Record<
  string,
  Partial<Record<Language, string>>
> = {
  Refresh: {
    fr: "Actualiser", de: "Aktualisieren", id: "Muat Ulang", th: "รีเฟรช", vi: "Làm mới",
    nl: "Vernieuwen", es: "Actualizar", pt: "Atualizar", ar: "تحديث", tr: "Yenile",
  },
  "Sign out": {
    fr: "Se déconnecter", de: "Abmelden", id: "Keluar", th: "ออกจากระบบ", vi: "Đăng xuất",
    nl: "Afmelden", es: "Cerrar sesión", pt: "Sair", ar: "تسجيل الخروج", tr: "Çıkış Yap",
  },
  "All Approvals": {
    fr: "Toutes les approbations", de: "Alle Freigaben", id: "Semua Persetujuan", th: "การอนุมัติทั้งหมด",
    vi: "Tất cả phê duyệt", nl: "Alle goedkeuringen", es: "Todas las aprobaciones", pt: "Todas as aprovações",
    ar: "جميع الموافقات", tr: "Tüm Onaylar",
  },
  "Requires admin action": {
    fr: "Action administrateur requise", de: "Aktion des Administrators erforderlich", id: "Memerlukan Tindakan Admin",
    th: "ต้องดำเนินการโดยผู้ดูแล", vi: "Cần quản trị viên xử lý", nl: "Actie van beheerder vereist",
    es: "Requiere acción del administrador", pt: "Requer ação do administrador", ar: "يتطلب إجراءً من المسؤول",
    tr: "Yönetici İşlemi Gerekiyor",
  },
  "Account holder": {
    fr: "Titulaire du compte", de: "Kontoinhaber", id: "Pemilik Rekening", th: "ชื่อเจ้าของบัญชี",
    vi: "Chủ tài khoản", nl: "Rekeninghouder", es: "Titular de la cuenta", pt: "Titular da conta",
    ar: "صاحب الحساب", tr: "Hesap Sahibi",
  },
  "Account number": {
    fr: "Numéro de compte", de: "Kontonummer", id: "Nomor Rekening", th: "เลขที่บัญชี",
    vi: "Số tài khoản", nl: "Rekeningnummer", es: "Número de cuenta", pt: "Número da conta",
    ar: "رقم الحساب", tr: "Hesap Numarası",
  },
  "Bank name": {
    fr: "Nom de la banque", de: "Name der Bank", id: "Nama Bank", th: "ชื่อธนาคาร",
    vi: "Tên ngân hàng", nl: "Naam van de bank", es: "Nombre del banco", pt: "Nome do banco",
    ar: "اسم البنك", tr: "Banka Adı",
  },
  "Payment notes": {
    fr: "Notes de paiement", de: "Zahlungshinweise", id: "Catatan Pembayaran", th: "หมายเหตุการชำระเงิน",
    vi: "Ghi chú thanh toán", nl: "Betalingsnotities", es: "Notas de pago", pt: "Observações de pagamento",
    ar: "ملاحظات الدفع", tr: "Ödeme Notları",
  },
  "Client payment instructions": {
    fr: "Instructions de paiement client", de: "Zahlungsanweisungen für Kunden", id: "Petunjuk Pembayaran Klien",
    th: "คำแนะนำการชำระเงินสำหรับลูกค้า", vi: "Hướng dẫn thanh toán cho khách hàng",
    nl: "Betalingsinstructies voor klanten", es: "Instrucciones de pago para clientes",
    pt: "Instruções de pagamento para clientes", ar: "تعليمات الدفع للعملاء", tr: "Müşteri Ödeme Talimatları",
  },
  "Save payment instructions": {
    fr: "Enregistrer les instructions de paiement", de: "Zahlungsanweisungen speichern",
    id: "Simpan Petunjuk Pembayaran", th: "บันทึกคำแนะนำการชำระเงิน", vi: "Lưu hướng dẫn thanh toán",
    nl: "Betalingsinstructies opslaan", es: "Guardar instrucciones de pago", pt: "Salvar instruções de pagamento",
    ar: "حفظ تعليمات الدفع", tr: "Ödeme Talimatlarını Kaydet",
  },
  "Verify payment": {
    fr: "Vérifier le paiement", de: "Zahlung überprüfen", id: "Verifikasi Pembayaran", th: "ตรวจสอบการชำระเงิน",
    vi: "Xác minh thanh toán", nl: "Betaling verifiëren", es: "Verificar pago", pt: "Verificar pagamento",
    ar: "التحقق من الدفع", tr: "Ödemeyi Doğrula",
  },
  "Manual payment verification": {
    fr: "Vérification manuelle du paiement", de: "Manuelle Zahlungsprüfung", id: "Verifikasi Pembayaran Manual",
    th: "ตรวจสอบการชำระเงินด้วยตนเอง", vi: "Xác minh thanh toán thủ công",
    nl: "Handmatige betalingscontrole", es: "Verificación manual del pago",
    pt: "Verificação manual do pagamento", ar: "التحقق اليدوي من الدفع", tr: "Manuel Ödeme Doğrulama",
  },
  "Manual plan adjustment": {
    fr: "Ajustement manuel du forfait", de: "Manuelle Tarifänderung", id: "Penyesuaian Paket Manual",
    th: "ปรับแพ็กเกจด้วยตนเอง", vi: "Điều chỉnh gói thủ công", nl: "Handmatige abonnementsaanpassing",
    es: "Ajuste manual del plan", pt: "Ajuste manual do plano", ar: "تعديل الخطة يدويًا", tr: "Manuel Plan Düzenlemesi",
  },
  "Active outlet usage": {
    fr: "Utilisation des points de vente actifs", de: "Nutzung aktiver Filialen", id: "Penggunaan Gerai Aktif",
    th: "การใช้งานสาขาที่เปิดอยู่", vi: "Mức sử dụng cửa hàng đang hoạt động",
    nl: "Gebruik van actieve vestigingen", es: "Uso de tiendas activas", pt: "Uso de lojas ativas",
    ar: "استخدام الفروع النشطة", tr: "Aktif Şube Kullanımı",
  },
  "Current subscription": {
    fr: "Abonnement actuel", de: "Aktuelles Abonnement", id: "Langganan Saat Ini", th: "การสมัครสมาชิกปัจจุบัน",
    vi: "Gói đăng ký hiện tại", nl: "Huidig abonnement", es: "Suscripción actual", pt: "Assinatura atual",
    ar: "الاشتراك الحالي", tr: "Mevcut Abonelik",
  },
  "Create Account": {
    fr: "Créer un compte", de: "Konto erstellen", id: "Buat Akun", th: "สร้างบัญชี", vi: "Tạo tài khoản",
    nl: "Account aanmaken", es: "Crear cuenta", pt: "Criar conta", ar: "إنشاء حساب", tr: "Hesap Oluştur",
  },
  "Create Your Account": {
    fr: "Créez votre compte", de: "Erstellen Sie Ihr Konto", id: "Buat Akun Anda", th: "สร้างบัญชีของคุณ",
    vi: "Tạo tài khoản của bạn", nl: "Maak uw account aan", es: "Crea tu cuenta", pt: "Crie sua conta",
    ar: "أنشئ حسابك", tr: "Hesabınızı Oluşturun",
  },
  "Choose Your Plan": {
    fr: "Choisissez votre forfait", de: "Wählen Sie Ihren Tarif", id: "Pilih Paket Anda", th: "เลือกแพ็กเกจของคุณ",
    vi: "Chọn gói dịch vụ", nl: "Kies uw abonnement", es: "Elige tu plan", pt: "Escolha seu plano",
    ar: "اختر خطتك", tr: "Planınızı Seçin",
  },
  "Select the tier that fits your business": {
    fr: "Choisissez le forfait adapté à votre entreprise", de: "Wählen Sie den passenden Tarif für Ihr Unternehmen",
    id: "Pilih paket yang sesuai untuk bisnis Anda", th: "เลือกแพ็กเกจที่เหมาะกับธุรกิจของคุณ",
    vi: "Chọn gói phù hợp với doanh nghiệp của bạn", nl: "Kies het abonnement dat bij uw bedrijf past",
    es: "Elige el plan adecuado para tu negocio", pt: "Escolha o plano ideal para sua empresa",
    ar: "اختر الخطة المناسبة لنشاطك التجاري", tr: "İşletmenize uygun planı seçin",
  },
  "Annual Plan": {
    fr: "Forfait annuel", de: "Jahresplan", id: "Paket Tahunan", th: "แพ็กเกจรายปี", vi: "Gói hằng năm",
    nl: "Jaarabonnement", es: "Plan anual", pt: "Plano anual", ar: "خطة سنوية", tr: "Yıllık Plan",
  },
  Monthly: {
    fr: "Mensuel", de: "Monatlich", id: "Bulanan", th: "รายเดือน", vi: "Hằng tháng", nl: "Maandelijks",
    es: "Mensual", pt: "Mensal", ar: "شهري", tr: "Aylık",
  },
  Yearly: {
    fr: "Annuel", de: "Jährlich", id: "Tahunan", th: "รายปี", vi: "Hằng năm", nl: "Jaarlijks",
    es: "Anual", pt: "Anual", ar: "سنوي", tr: "Yıllık",
  },
  Popular: {
    fr: "Populaire", de: "Beliebt", id: "Populer", th: "ยอดนิยม", vi: "Phổ biến", nl: "Populair",
    es: "Popular", pt: "Popular", ar: "الأكثر شيوعًا", tr: "Popüler",
  },
  "Already have an account?": {
    fr: "Vous avez déjà un compte ?", de: "Haben Sie bereits ein Konto?", id: "Sudah punya akun?",
    th: "มีบัญชีอยู่แล้วใช่ไหม?", vi: "Bạn đã có tài khoản?", nl: "Heeft u al een account?",
    es: "¿Ya tienes una cuenta?", pt: "Já tem uma conta?", ar: "هل لديك حساب بالفعل؟", tr: "Zaten hesabınız var mı?",
  },
  "Continue with": {
    fr: "Continuer avec", de: "Weiter mit", id: "Lanjutkan dengan", th: "ดำเนินการต่อด้วย",
    vi: "Tiếp tục với", nl: "Doorgaan met", es: "Continuar con", pt: "Continuar com",
    ar: "المتابعة باستخدام", tr: "Şununla Devam Et",
  },
  "Staff & Cashiers": {
    fr: "Personnel et caissiers", de: "Personal und Kassenkräfte", id: "Staf & Kasir", th: "พนักงานและแคชเชียร์",
    vi: "Nhân viên và thu ngân", nl: "Medewerkers en kassamedewerkers", es: "Personal y cajeros",
    pt: "Equipe e caixas", ar: "الموظفون وأمناء الصندوق", tr: "Personel ve Kasiyerler",
  },
  "Add First Staff Member": {
    fr: "Ajouter le premier membre du personnel", de: "Ersten Mitarbeiter hinzufügen", id: "Tambah Staf Pertama",
    th: "เพิ่มพนักงานคนแรก", vi: "Thêm nhân viên đầu tiên", nl: "Eerste medewerker toevoegen",
    es: "Añadir al primer miembro del personal", pt: "Adicionar o primeiro funcionário",
    ar: "إضافة أول موظف", tr: "İlk Personeli Ekle",
  },
  "No staff members yet": {
    fr: "Aucun membre du personnel pour le moment", de: "Noch keine Mitarbeiter vorhanden", id: "Belum ada staf",
    th: "ยังไม่มีพนักงาน", vi: "Chưa có nhân viên", nl: "Nog geen medewerkers", es: "Aún no hay personal",
    pt: "Ainda não há funcionários", ar: "لا يوجد موظفون بعد", tr: "Henüz personel yok",
  },
  "Assign to Branch Outlet *": {
    fr: "Affecter au point de vente *", de: "Filiale zuweisen *", id: "Tetapkan ke Gerai Cabang *",
    th: "กำหนดให้สาขา *", vi: "Phân công cửa hàng chi nhánh *", nl: "Toewijzen aan vestiging *",
    es: "Asignar a la tienda *", pt: "Atribuir à loja *", ar: "التعيين للفرع *", tr: "Şubeye Ata *",
  },
  "Create Outlet First": {
    fr: "Créez d’abord un point de vente", de: "Erstellen Sie zuerst eine Filiale", id: "Buat Gerai Terlebih Dahulu",
    th: "สร้างสาขาก่อน", vi: "Tạo cửa hàng trước", nl: "Maak eerst een vestiging aan",
    es: "Crea primero una tienda", pt: "Crie uma loja primeiro", ar: "أنشئ فرعًا أولاً", tr: "Önce Bir Şube Oluşturun",
  },
  "Record Expense": {
    fr: "Enregistrer une dépense", de: "Ausgabe erfassen", id: "Catat Pengeluaran", th: "บันทึกค่าใช้จ่าย",
    vi: "Ghi nhận chi phí", nl: "Uitgave registreren", es: "Registrar gasto", pt: "Registrar despesa",
    ar: "تسجيل مصروف", tr: "Gider Kaydet",
  },
  "Expense Records": {
    fr: "Registre des dépenses", de: "Ausgabenübersicht", id: "Catatan Pengeluaran", th: "บันทึกค่าใช้จ่าย",
    vi: "Danh sách chi phí", nl: "Uitgavenoverzicht", es: "Registro de gastos", pt: "Registro de despesas",
    ar: "سجل المصروفات", tr: "Gider Kayıtları",
  },
  "Today's Transactions": {
    fr: "Transactions du jour", de: "Heutige Transaktionen", id: "Transaksi Hari Ini", th: "ธุรกรรมวันนี้",
    vi: "Giao dịch hôm nay", nl: "Transacties vandaag", es: "Transacciones de hoy", pt: "Transações de hoje",
    ar: "معاملات اليوم", tr: "Bugünkü İşlemler",
  },
  "Low Stock Alerts": {
    fr: "Alertes de stock faible", de: "Warnungen bei niedrigem Bestand", id: "Peringatan Stok Menipis",
    th: "การแจ้งเตือนสินค้าใกล้หมด", vi: "Cảnh báo sắp hết hàng", nl: "Meldingen lage voorraad",
    es: "Alertas de existencias bajas", pt: "Alertas de estoque baixo", ar: "تنبيهات انخفاض المخزون",
    tr: "Düşük Stok Uyarıları",
  },
  "All products well stocked.": {
    fr: "Tous les produits sont en stock.", de: "Alle Produkte sind ausreichend vorrätig.",
    id: "Semua produk memiliki stok yang cukup.", th: "สินค้าทั้งหมดมีสต็อกเพียงพอ",
    vi: "Tất cả sản phẩm đều còn đủ hàng.", nl: "Alle producten zijn voldoende op voorraad.",
    es: "Todos los productos tienen existencias suficientes.", pt: "Todos os produtos estão bem abastecidos.",
    ar: "جميع المنتجات متوفرة بمخزون كافٍ.", tr: "Tüm ürünlerin stoğu yeterli.",
  },
  "No sales today.": {
    fr: "Aucune vente aujourd’hui.", de: "Heute keine Verkäufe.", id: "Belum ada penjualan hari ini.",
    th: "วันนี้ยังไม่มีการขาย", vi: "Hôm nay chưa có giao dịch bán.", nl: "Vandaag zijn er geen verkopen.",
    es: "No hay ventas hoy.", pt: "Não houve vendas hoje.", ar: "لا توجد مبيعات اليوم.", tr: "Bugün satış yok.",
  },
  "Restock now": {
    fr: "Réapprovisionner", de: "Jetzt auffüllen", id: "Isi ulang stok", th: "เติมสต็อกตอนนี้",
    vi: "Bổ sung hàng ngay", nl: "Nu aanvullen", es: "Reabastecer ahora", pt: "Repor estoque agora",
    ar: "أعد التخزين الآن", tr: "Şimdi Stok Yenile",
  },
  "Start Selling": {
    fr: "Commencer à vendre", de: "Mit dem Verkauf beginnen", id: "Mulai Berjualan", th: "เริ่มขาย",
    vi: "Bắt đầu bán hàng", nl: "Begin met verkopen", es: "Empezar a vender", pt: "Começar a vender",
    ar: "ابدأ البيع", tr: "Satışa Başla",
  },
  "Recent Transactions": {
    fr: "Transactions récentes", de: "Letzte Transaktionen", id: "Transaksi Terbaru", th: "ธุรกรรมล่าสุด",
    vi: "Giao dịch gần đây", nl: "Recente transacties", es: "Transacciones recientes", pt: "Transações recentes",
    ar: "المعاملات الأخيرة", tr: "Son İşlemler",
  },
  "Your Outlets": {
    fr: "Vos points de vente", de: "Ihre Filialen", id: "Gerai Anda", th: "สาขาของคุณ",
    vi: "Cửa hàng của bạn", nl: "Uw vestigingen", es: "Tus tiendas", pt: "Suas lojas",
    ar: "فروعك", tr: "Şubeleriniz",
  },
  "Manage outlets": {
    fr: "Gérer les points de vente", de: "Filialen verwalten", id: "Kelola Gerai", th: "จัดการสาขา",
    vi: "Quản lý cửa hàng", nl: "Vestigingen beheren", es: "Administrar tiendas", pt: "Gerenciar lojas",
    ar: "إدارة الفروع", tr: "Şubeleri Yönet",
  },
  "No outlets created yet.": {
    fr: "Aucun point de vente créé pour le moment.", de: "Es wurden noch keine Filialen erstellt.",
    id: "Belum ada gerai yang dibuat.", th: "ยังไม่ได้สร้างสาขา", vi: "Chưa tạo cửa hàng nào.",
    nl: "Er zijn nog geen vestigingen aangemaakt.", es: "Aún no se han creado tiendas.",
    pt: "Nenhuma loja foi criada ainda.", ar: "لم يتم إنشاء أي فروع بعد.", tr: "Henüz şube oluşturulmadı.",
  },
  "Create First Outlet": {
    fr: "Créer le premier point de vente", de: "Erste Filiale erstellen", id: "Buat Gerai Pertama",
    th: "สร้างสาขาแรก", vi: "Tạo cửa hàng đầu tiên", nl: "Eerste vestiging aanmaken",
    es: "Crear la primera tienda", pt: "Criar a primeira loja", ar: "إنشاء أول فرع", tr: "İlk Şubeyi Oluştur",
  },
  "New Outlet": {
    fr: "Nouveau point de vente", de: "Neue Filiale", id: "Gerai Baru", th: "สาขาใหม่",
    vi: "Cửa hàng mới", nl: "Nieuwe vestiging", es: "Nueva tienda", pt: "Nova loja",
    ar: "فرع جديد", tr: "Yeni Şube",
  },
  "No activity recorded yet.": {
    fr: "Aucune activité enregistrée pour le moment.", de: "Bisher wurden keine Aktivitäten erfasst.",
    id: "Belum ada aktivitas yang tercatat.", th: "ยังไม่มีกิจกรรมที่บันทึกไว้",
    vi: "Chưa có hoạt động nào được ghi nhận.", nl: "Er is nog geen activiteit vastgelegd.",
    es: "Aún no se ha registrado ninguna actividad.", pt: "Nenhuma atividade registrada ainda.",
    ar: "لم يتم تسجيل أي نشاط بعد.", tr: "Henüz etkinlik kaydı yok.",
  },
  "Print / PDF": {
    fr: "Imprimer / PDF", de: "Drucken / PDF", id: "Cetak / PDF", th: "พิมพ์ / PDF",
    vi: "In / PDF", nl: "Afdrukken / PDF", es: "Imprimir / PDF", pt: "Imprimir / PDF",
    ar: "طباعة / PDF", tr: "Yazdır / PDF",
  },
  "No customers found.": {
    fr: "Aucun client trouvé.", de: "Keine Kunden gefunden.", id: "Pelanggan tidak ditemukan.",
    th: "ไม่พบลูกค้า", vi: "Không tìm thấy khách hàng.", nl: "Geen klanten gevonden.",
    es: "No se encontraron clientes.", pt: "Nenhum cliente encontrado.", ar: "لم يتم العثور على عملاء.",
    tr: "Müşteri bulunamadı.",
  },
  "No products found.": {
    fr: "Aucun produit trouvé.", de: "Keine Produkte gefunden.", id: "Produk tidak ditemukan.",
    th: "ไม่พบสินค้า", vi: "Không tìm thấy sản phẩm.", nl: "Geen producten gevonden.",
    es: "No se encontraron productos.", pt: "Nenhum produto encontrado.", ar: "لم يتم العثور على منتجات.",
    tr: "Ürün bulunamadı.",
  },
  "No products found": {
    fr: "Aucun produit trouvé", de: "Keine Produkte gefunden", id: "Produk tidak ditemukan",
    th: "ไม่พบสินค้า", vi: "Không tìm thấy sản phẩm", nl: "Geen producten gevonden",
    es: "No se encontraron productos", pt: "Nenhum produto encontrado", ar: "لم يتم العثور على منتجات",
    tr: "Ürün bulunamadı",
  },
  "No expenses recorded yet.": {
    fr: "Aucune dépense enregistrée pour le moment.", de: "Bisher wurden keine Ausgaben erfasst.",
    id: "Belum ada pengeluaran yang tercatat.", th: "ยังไม่มีการบันทึกค่าใช้จ่าย",
    vi: "Chưa có khoản chi nào được ghi nhận.", nl: "Er zijn nog geen uitgaven geregistreerd.",
    es: "Aún no se han registrado gastos.", pt: "Nenhuma despesa registrada ainda.",
    ar: "لم يتم تسجيل أي مصروفات بعد.", tr: "Henüz gider kaydı yok.",
  },
  "Add First Product": {
    fr: "Ajouter le premier produit", de: "Erstes Produkt hinzufügen", id: "Tambah Produk Pertama",
    th: "เพิ่มสินค้ารายการแรก", vi: "Thêm sản phẩm đầu tiên", nl: "Eerste product toevoegen",
    es: "Añadir el primer producto", pt: "Adicionar o primeiro produto", ar: "إضافة أول منتج",
    tr: "İlk Ürünü Ekle",
  },
  "All Categories": {
    fr: "Toutes les catégories", de: "Alle Kategorien", id: "Semua Kategori", th: "หมวดหมู่ทั้งหมด",
    vi: "Tất cả danh mục", nl: "Alle categorieën", es: "Todas las categorías", pt: "Todas as categorias",
    ar: "جميع الفئات", tr: "Tüm Kategoriler",
  },
  "Current stock:": {
    fr: "Stock actuel :", de: "Aktueller Bestand:", id: "Stok saat ini:", th: "สต็อกปัจจุบัน:",
    vi: "Tồn kho hiện tại:", nl: "Huidige voorraad:", es: "Existencias actuales:", pt: "Estoque atual:",
    ar: "المخزون الحالي:", tr: "Mevcut Stok:",
  },
  "No customers yet": {
    fr: "Aucun client pour le moment", de: "Noch keine Kunden vorhanden", id: "Belum ada pelanggan",
    th: "ยังไม่มีลูกค้า", vi: "Chưa có khách hàng", nl: "Nog geen klanten",
    es: "Aún no hay clientes", pt: "Ainda não há clientes", ar: "لا يوجد عملاء بعد", tr: "Henüz müşteri yok",
  },
  "Add First Customer": {
    fr: "Ajouter le premier client", de: "Ersten Kunden hinzufügen", id: "Tambah Pelanggan Pertama",
    th: "เพิ่มลูกค้ารายแรก", vi: "Thêm khách hàng đầu tiên", nl: "Eerste klant toevoegen",
    es: "Añadir al primer cliente", pt: "Adicionar o primeiro cliente", ar: "إضافة أول عميل",
    tr: "İlk Müşteriyi Ekle",
  },
  "No sales data yet.": {
    fr: "Aucune donnée de vente pour le moment.", de: "Noch keine Verkaufsdaten vorhanden.",
    id: "Belum ada data penjualan.", th: "ยังไม่มีข้อมูลการขาย", vi: "Chưa có dữ liệu bán hàng.",
    nl: "Er zijn nog geen verkoopgegevens.", es: "Aún no hay datos de ventas.",
    pt: "Ainda não há dados de vendas.", ar: "لا توجد بيانات مبيعات بعد.", tr: "Henüz satış verisi yok.",
  },
  "Revenue by Outlet (This Month)": {
    fr: "Chiffre d’affaires par point de vente (ce mois-ci)", de: "Umsatz nach Filiale (diesen Monat)",
    id: "Pendapatan per Gerai (Bulan Ini)", th: "รายได้แยกตามสาขา (เดือนนี้)",
    vi: "Doanh thu theo cửa hàng (tháng này)", nl: "Omzet per vestiging (deze maand)",
    es: "Ingresos por tienda (este mes)", pt: "Receita por loja (este mês)",
    ar: "الإيرادات حسب الفرع (هذا الشهر)", tr: "Şubeye Göre Gelir (Bu Ay)",
  },
  "% of total revenue": {
    fr: "% du chiffre d’affaires total", de: "% des Gesamtumsatzes", id: "% dari total pendapatan",
    th: "% ของรายได้ทั้งหมด", vi: "% tổng doanh thu", nl: "% van de totale omzet",
    es: "% de los ingresos totales", pt: "% da receita total", ar: "% من إجمالي الإيرادات",
    tr: "Toplam Gelirin %",
  },
  "Business Profile": {
    fr: "Profil de l’entreprise", de: "Unternehmensprofil", id: "Profil Bisnis", th: "โปรไฟล์ธุรกิจ",
    vi: "Hồ sơ doanh nghiệp", nl: "Bedrijfsprofiel", es: "Perfil de la empresa", pt: "Perfil da empresa",
    ar: "ملف النشاط التجاري", tr: "İşletme Profili",
  },
  "Tax & Currency": {
    fr: "Taxes et devise", de: "Steuern und Währung", id: "Pajak & Mata Uang", th: "ภาษีและสกุลเงิน",
    vi: "Thuế và tiền tệ", nl: "Belasting en valuta", es: "Impuestos y moneda",
    pt: "Impostos e moeda", ar: "الضرائب والعملة", tr: "Vergi ve Para Birimi",
  },
  "Save Settings": {
    fr: "Enregistrer les paramètres", de: "Einstellungen speichern", id: "Simpan Pengaturan",
    th: "บันทึกการตั้งค่า", vi: "Lưu cài đặt", nl: "Instellingen opslaan",
    es: "Guardar configuración", pt: "Salvar configurações", ar: "حفظ الإعدادات", tr: "Ayarları Kaydet",
  },
  "Outlet Info": {
    fr: "Informations du point de vente", de: "Filialinformationen", id: "Info Gerai", th: "ข้อมูลสาขา",
    vi: "Thông tin cửa hàng", nl: "Vestigingsgegevens", es: "Información de la tienda",
    pt: "Informações da loja", ar: "معلومات الفرع", tr: "Şube Bilgileri",
  },
  "Offline Data Management": {
    fr: "Gestion des données hors ligne", de: "Offline-Datenverwaltung", id: "Pengelolaan Data Offline",
    th: "จัดการข้อมูลออฟไลน์", vi: "Quản lý dữ liệu ngoại tuyến", nl: "Offline gegevensbeheer",
    es: "Administración de datos sin conexión", pt: "Gerenciamento de dados offline",
    ar: "إدارة البيانات دون اتصال", tr: "Çevrimdışı Veri Yönetimi",
  },
  "Sync Status": {
    fr: "État de la synchronisation", de: "Synchronisierungsstatus", id: "Status Sinkronisasi",
    th: "สถานะการซิงค์", vi: "Trạng thái đồng bộ", nl: "Synchronisatiestatus",
    es: "Estado de sincronización", pt: "Status da sincronização", ar: "حالة المزامنة", tr: "Eşitleme Durumu",
  },
  "Sync Now": {
    fr: "Synchroniser maintenant", de: "Jetzt synchronisieren", id: "Sinkronkan Sekarang",
    th: "ซิงค์ตอนนี้", vi: "Đồng bộ ngay", nl: "Nu synchroniseren", es: "Sincronizar ahora",
    pt: "Sincronizar agora", ar: "زامن الآن", tr: "Şimdi Eşitle",
  },
  "No outlets yet": {
    fr: "Aucun point de vente pour le moment", de: "Noch keine Filialen vorhanden",
    id: "Belum ada gerai", th: "ยังไม่มีสาขา", vi: "Chưa có cửa hàng", nl: "Nog geen vestigingen",
    es: "Aún no hay tiendas", pt: "Ainda não há lojas", ar: "لا توجد فروع بعد", tr: "Henüz şube yok",
  },
  "Create your first physical branch to pair terminals and assign cashiers.": {
    fr: "Créez votre premier point de vente pour associer des terminaux et affecter des caissiers.",
    de: "Erstellen Sie Ihre erste Filiale, um Terminals zu koppeln und Kassenkräfte zuzuweisen.",
    id: "Buat gerai fisik pertama untuk memasangkan terminal dan menetapkan kasir.",
    th: "สร้างสาขาแรกเพื่อจับคู่เครื่องขายและกำหนดแคชเชียร์",
    vi: "Tạo cửa hàng đầu tiên để ghép nối thiết bị bán hàng và phân công thu ngân.",
    nl: "Maak uw eerste vestiging aan om terminals te koppelen en kassamedewerkers toe te wijzen.",
    es: "Crea tu primera tienda física para vincular terminales y asignar cajeros.",
    pt: "Crie sua primeira loja física para conectar terminais e atribuir caixas.",
    ar: "أنشئ فرعك الأول لربط أجهزة نقاط البيع وتعيين أمناء الصندوق.",
    tr: "Terminalleri eşleştirmek ve kasiyer atamak için ilk fiziksel şubenizi oluşturun.",
  },
  "Enable standard sales tax calculation at this outlet": {
    fr: "Activer le calcul standard de la taxe de vente pour ce point de vente",
    de: "Die standardmäßige Berechnung der Umsatzsteuer für diese Filiale aktivieren",
    id: "Aktifkan penghitungan pajak penjualan standar di gerai ini",
    th: "เปิดใช้การคำนวณภาษีขายมาตรฐานที่สาขานี้",
    vi: "Bật tính thuế bán hàng tiêu chuẩn tại cửa hàng này",
    nl: "Standaardberekening van omzetbelasting inschakelen voor deze vestiging",
    es: "Activar el cálculo estándar del impuesto sobre las ventas en esta tienda",
    pt: "Ativar o cálculo padrão do imposto sobre vendas nesta loja",
    ar: "تفعيل احتساب ضريبة المبيعات القياسية في هذا الفرع",
    tr: "Bu şubede standart satış vergisi hesaplamasını etkinleştir",
  },
  "Cart is empty": {
    fr: "Le panier est vide", de: "Der Warenkorb ist leer", id: "Keranjang kosong", th: "ตะกร้าว่างเปล่า",
    vi: "Giỏ hàng trống", nl: "De winkelwagen is leeg", es: "El carrito está vacío",
    pt: "O carrinho está vazio", ar: "السلة فارغة", tr: "Sepet boş",
  },
  "Amount Due": {
    fr: "Montant dû", de: "Fälliger Betrag", id: "Jumlah Tagihan", th: "ยอดที่ต้องชำระ",
    vi: "Số tiền cần thanh toán", nl: "Te betalen bedrag", es: "Importe pendiente",
    pt: "Valor devido", ar: "المبلغ المستحق", tr: "Ödenecek Tutar",
  },
  "Amount Tendered": {
    fr: "Montant remis", de: "Erhaltener Betrag", id: "Jumlah Dibayarkan", th: "จำนวนเงินที่รับมา",
    vi: "Số tiền khách đưa", nl: "Ontvangen bedrag", es: "Importe entregado",
    pt: "Valor recebido", ar: "المبلغ المدفوع", tr: "Alınan Tutar",
  },
  "Confirm Sale": {
    fr: "Confirmer la vente", de: "Verkauf bestätigen", id: "Konfirmasi Penjualan", th: "ยืนยันการขาย",
    vi: "Xác nhận giao dịch", nl: "Verkoop bevestigen", es: "Confirmar venta",
    pt: "Confirmar venda", ar: "تأكيد البيع", tr: "Satışı Onayla",
  },
  "Payment Method": {
    fr: "Mode de paiement", de: "Zahlungsmethode", id: "Metode Pembayaran", th: "วิธีการชำระเงิน",
    vi: "Phương thức thanh toán", nl: "Betaalmethode", es: "Método de pago",
    pt: "Forma de pagamento", ar: "طريقة الدفع", tr: "Ödeme Yöntemi",
  },
  "Tap a product to add": {
    fr: "Touchez un produit pour l’ajouter", de: "Tippen Sie auf ein Produkt, um es hinzuzufügen",
    id: "Ketuk produk untuk menambahkannya", th: "แตะสินค้าเพื่อเพิ่ม",
    vi: "Chạm vào sản phẩm để thêm", nl: "Tik op een product om het toe te voegen",
    es: "Toca un producto para añadirlo", pt: "Toque em um produto para adicioná-lo",
    ar: "اضغط على منتج لإضافته", tr: "Eklemek için bir ürüne dokunun",
  },
  "Thermal paper width": {
    fr: "Largeur du papier thermique", de: "Breite des Thermopapiers", id: "Lebar Kertas Termal",
    th: "ความกว้างกระดาษความร้อน", vi: "Chiều rộng giấy in nhiệt", nl: "Breedte thermisch papier",
    es: "Ancho del papel térmico", pt: "Largura do papel térmico", ar: "عرض الورق الحراري",
    tr: "Termal Kağıt Genişliği",
  },
  "Use operating system print dialog": {
    fr: "Utiliser la boîte de dialogue d’impression du système", de: "Systemdialog zum Drucken verwenden",
    id: "Gunakan dialog cetak sistem operasi", th: "ใช้กล่องโต้ตอบการพิมพ์ของระบบปฏิบัติการ",
    vi: "Dùng hộp thoại in của hệ điều hành", nl: "Afdrukvenster van het besturingssysteem gebruiken",
    es: "Usar el diálogo de impresión del sistema operativo", pt: "Usar a janela de impressão do sistema",
    ar: "استخدام نافذة الطباعة الخاصة بنظام التشغيل", tr: "İşletim sisteminin yazdırma iletişim kutusunu kullan",
  },
  "Sale Receipt": {
    fr: "Reçu de vente", de: "Verkaufsbeleg", id: "Struk Penjualan", th: "ใบเสร็จการขาย",
    vi: "Hóa đơn bán hàng", nl: "Verkoopbon", es: "Recibo de venta", pt: "Recibo de venda",
    ar: "إيصال البيع", tr: "Satış Fişi",
  },
  "Subtotal": {
    fr: "Sous-total", de: "Zwischensumme", id: "Subtotal", th: "ยอดรวมย่อย", vi: "Tạm tính",
    nl: "Subtotaal", es: "Subtotal", pt: "Subtotal", ar: "المجموع الفرعي", tr: "Ara Toplam",
  },
  "View Cart": {
    fr: "Voir le panier", de: "Warenkorb anzeigen", id: "Lihat Keranjang", th: "ดูตะกร้า",
    vi: "Xem giỏ hàng", nl: "Winkelwagen bekijken", es: "Ver carrito", pt: "Ver carrinho",
    ar: "عرض السلة", tr: "Sepeti Görüntüle",
  },
  "No merchants found matching the filter criteria.": {
    fr: "Aucun commerçant ne correspond aux critères de filtrage.",
    de: "Keine Händler entsprechen den Filterkriterien.",
    id: "Tidak ada pedagang yang sesuai dengan kriteria filter.",
    th: "ไม่พบผู้ค้าตามเงื่อนไขตัวกรอง",
    vi: "Không tìm thấy người bán phù hợp với tiêu chí lọc.",
    nl: "Geen verkopers gevonden die aan de filtercriteria voldoen.",
    es: "No se encontraron comerciantes que coincidan con los filtros.",
    pt: "Nenhum comerciante corresponde aos critérios de filtro.",
    ar: "لم يتم العثور على تجار يطابقون معايير التصفية.",
    tr: "Filtre ölçütleriyle eşleşen satıcı bulunamadı.",
  },
  "Merchant Management": {
    fr: "Gestion des commerçants", de: "Händlerverwaltung", id: "Manajemen Pedagang",
    th: "จัดการผู้ค้า", vi: "Quản lý người bán", nl: "Verkopersbeheer",
    es: "Gestión de comerciantes", pt: "Gerenciamento de comerciantes",
    ar: "إدارة التجار", tr: "Satıcı Yönetimi",
  },
  "Pending Approvals": {
    fr: "Approbations en attente", de: "Ausstehende Genehmigungen", id: "Persetujuan Tertunda",
    th: "รายการอนุมัติที่รอดำเนินการ", vi: "Yêu cầu đang chờ duyệt",
    nl: "Wachtende goedkeuringen", es: "Aprobaciones pendientes",
    pt: "Aprovações pendentes", ar: "الموافقات المعلّقة", tr: "Bekleyen Onaylar",
  },
  "Rejected Users": {
    fr: "Utilisateurs refusés", de: "Abgelehnte Benutzer", id: "Pengguna Ditolak",
    th: "ผู้ใช้ที่ถูกปฏิเสธ", vi: "Người dùng bị từ chối", nl: "Afgewezen gebruikers",
    es: "Usuarios rechazados", pt: "Usuários rejeitados", ar: "المستخدمون المرفوضون",
    tr: "Reddedilen Kullanıcılar",
  },
  "Total Merchants": {
    fr: "Nombre total de commerçants", de: "Händler insgesamt", id: "Total Pedagang",
    th: "ผู้ค้าทั้งหมด", vi: "Tổng số người bán", nl: "Totaal aantal verkopers",
    es: "Total de comerciantes", pt: "Total de comerciantes",
    ar: "إجمالي التجار", tr: "Toplam Satıcı",
  },
  "Access denied accounts": {
    fr: "Comptes dont l’accès est refusé", de: "Konten mit verweigertem Zugriff",
    id: "Akun dengan akses ditolak", th: "บัญชีที่ถูกปฏิเสธการเข้าถึง",
    vi: "Tài khoản bị từ chối truy cập", nl: "Accounts met geweigerde toegang",
    es: "Cuentas con acceso denegado", pt: "Contas com acesso negado",
    ar: "الحسابات الممنوعة من الوصول", tr: "Erişimi Reddedilen Hesaplar",
  },
  "All registered records": {
    fr: "Tous les dossiers enregistrés", de: "Alle registrierten Einträge",
    id: "Semua catatan terdaftar", th: "รายการที่ลงทะเบียนทั้งหมด",
    vi: "Tất cả hồ sơ đã đăng ký", nl: "Alle geregistreerde records",
    es: "Todos los registros", pt: "Todos os registros",
    ar: "جميع السجلات المسجلة", tr: "Tüm Kayıtlı Kayıtlar",
  },
  "No active Enterprise subscriptions yet.": {
    fr: "Aucun abonnement Enterprise actif pour le moment.",
    de: "Es gibt noch keine aktiven Enterprise-Abonnements.",
    id: "Belum ada langganan Enterprise yang aktif.",
    th: "ยังไม่มีการสมัครแพ็กเกจ Enterprise ที่ใช้งานอยู่",
    vi: "Chưa có gói Enterprise nào đang hoạt động.",
    nl: "Er zijn nog geen actieve Enterprise-abonnementen.",
    es: "Aún no hay suscripciones Enterprise activas.",
    pt: "Ainda não há assinaturas Enterprise ativas.",
    ar: "لا توجد اشتراكات Enterprise نشطة حتى الآن.",
    tr: "Henüz etkin Enterprise aboneliği yok.",
  },
  "No approved tenants are available to adjust.": {
    fr: "Aucun client approuvé n’est disponible pour modification.",
    de: "Es sind keine genehmigten Kunden zur Anpassung verfügbar.",
    id: "Tidak ada pelanggan yang disetujui untuk disesuaikan.",
    th: "ไม่มีลูกค้าที่ได้รับอนุมัติให้ปรับเปลี่ยน",
    vi: "Không có khách hàng đã duyệt nào để điều chỉnh.",
    nl: "Er zijn geen goedgekeurde klanten beschikbaar om aan te passen.",
    es: "No hay clientes aprobados disponibles para modificar.",
    pt: "Não há clientes aprovados disponíveis para ajuste.",
    ar: "لا يوجد عملاء معتمدون متاحون للتعديل.",
    tr: "Düzenlenecek onaylı müşteri yok.",
  },
  "No paid subscriptions are active yet.": {
    fr: "Aucun abonnement payant n’est actif pour le moment.",
    de: "Es sind noch keine kostenpflichtigen Abonnements aktiv.",
    id: "Belum ada langganan berbayar yang aktif.",
    th: "ยังไม่มีการสมัครสมาชิกแบบชำระเงินที่ใช้งานอยู่",
    vi: "Chưa có gói trả phí nào đang hoạt động.",
    nl: "Er zijn nog geen betaalde abonnementen actief.",
    es: "Aún no hay suscripciones de pago activas.",
    pt: "Ainda não há assinaturas pagas ativas.",
    ar: "لا توجد اشتراكات مدفوعة نشطة حتى الآن.",
    tr: "Henüz etkin ücretli abonelik yok.",
  },
  "No payments are waiting for review.": {
    fr: "Aucun paiement n’est en attente de vérification.",
    de: "Es sind keine Zahlungen zur Prüfung ausstehend.",
    id: "Tidak ada pembayaran yang menunggu peninjauan.",
    th: "ไม่มีรายการชำระเงินที่รอตรวจสอบ",
    vi: "Không có khoản thanh toán nào đang chờ xem xét.",
    nl: "Er staan geen betalingen klaar voor beoordeling.",
    es: "No hay pagos pendientes de revisión.",
    pt: "Não há pagamentos aguardando análise.",
    ar: "لا توجد مدفوعات بانتظار المراجعة.",
    tr: "İnceleme bekleyen ödeme yok.",
  },
};

const englishKeysByValue = new Map<string, TranslationKey>(
  (Object.keys(english) as TranslationKey[]).map((key) => [english[key], key]),
)

export function translateUiText(language: Language, source: string): string {
  if (language === "en") return source
  const leading = source.match(/^\s*/)?.[0] ?? "";
  const trailing = source.match(/\s*$/)?.[0] ?? "";
  const normalized = source.trim();
  const key = englishKeysByValue.get(normalized);
  const translated =
    (key && translations[language][key]) ??
    pageTextTranslations[normalized]?.[language] ??
    additionalPageTextTranslations[normalized]?.[language] ??
    normalized;
  return `${leading}${translated}${trailing}`;
}
