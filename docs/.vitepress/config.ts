import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "دليل Docker و Docker Compose الشامل",
  description: "دليل تعليمي وتوثيق شامل لـ Docker و Docker Compose للمبتدئين والمحترفين",
  themeConfig: {
    search: {
      provider: 'local'
    }
  },

  locales: {
    root: {
      label: 'العربية',
      lang: 'ar',
      dir: 'rtl',
      link: '/ar/',
      title: 'دليل Docker الشامل',
      description: 'تعلم Docker و Docker Compose من الصفر إلى الاحتراف',
      themeConfig: {
        nav: [
          { text: 'الرئيسية', link: '/ar/' },
          { text: 'الدليل التفصيلي', link: '/ar/01-Introduction-and-Concepts' }
        ],
        sidebar: [
          {
            text: 'دليل Docker و Docker Compose',
            items: [
              { text: '1. مقدمة والمفاهيم الأساسية', link: '/ar/01-Introduction-and-Concepts' },
              { text: '2. الصور (Images) والحاويات (Containers)', link: '/ar/02-Images-and-Containers' },
              { text: '3. بناء الصور باستخدام Dockerfile', link: '/ar/03-Dockerfile-and-Building' },
              { text: '4. تنفيذ الأوامر، الـ Logs والتشخيص', link: '/ar/04-Commands-Logs-Exec' },
              { text: '5. إدارة التطبيقات بـ Docker Compose', link: '/ar/05-Docker-Compose' },
              { text: '6. بيئة التطوير (Dev) مقابل الإنتاج (Prod)', link: '/ar/06-Development-vs-Production' },
              { text: '7. مشروع عملي كامل (Express + React)', link: '/ar/07-Fullstack-Express-React-Example' },
              { text: '8. أفضل الممارسات وملخص الأوامر (Cheat Sheet)', link: '/ar/08-Web-Dev-Best-Practices-and-CheatSheet' },
            ]
          }
        ],
        footer: {
          message: 'تم الإصدار تحت رخصة MIT.',
          copyright: 'حقوق النشر © 2024-الحاضر'
        },
        docFooter: {
          prev: 'الصفحة السابقة',
          next: 'الصفحة التالية'
        },
        outline: {
          label: 'في هذه الصفحة',
        },
        lastUpdated: {
          text: 'آخر تحديث'
        },
        returnToTopLabel: 'العودة إلى الأعلى',
        sidebarMenuLabel: 'القائمة',
        darkModeSwitchLabel: 'المظهر',
        lightModeSwitchTitle: 'التبديل إلى الوضع الفاتح',
        darkModeSwitchTitle: 'التبديل إلى الوضع الداكن',
      }
    }
  }
})
