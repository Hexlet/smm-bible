// Меню сайта. У каждого раздела своё боковое меню, а в шапке стоят ссылки на разделы.
// Новая страница добавляется сюда, иначе сборка упадёт: в меню её было бы не найти.
export type MenuItem = { label: string; link: string } | { label: string; collapsed?: boolean; items: MenuItem[] }

export interface Section {
  label: string
  link: string
  items: MenuItem[]
}

export const sections: Section[] = [
  {
    label: 'Руководство',
    link: '/guide/',
    items: [
      { label: 'Оглавление руководства', link: '/guide/' },
      { label: 'Маршруты по рабочим задачам', link: '/guide/routes' },
      { label: 'Учебный проект: пилот мастерской', link: '/guide/workshop-pilot' },
      {
        label: 'Основы и стратегия',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/strategy/' },
          { label: 'Роль SMM и задачи бизнеса', link: '/strategy/role' },
          { label: 'Исследование аудитории', link: '/strategy/audience' },
          { label: 'Рынок и конкуренты', link: '/strategy/competitors' },
          { label: 'Позиционирование и ценность подписки', link: '/strategy/positioning' },
          { label: 'Бренд и коммуникационная стратегия', link: '/strategy/communications' },
          { label: 'Как люди находят и потребляют контент', link: '/strategy/content-consumption' },
          { label: 'Путь от первого контакта до рекомендации', link: '/funnels/customer-journey' },
          { label: 'Выбор площадок и стратегия', link: '/strategy/channels' },
          { label: 'Выбор показателей под задачу', link: '/analytics/goals' },
          { label: 'Бюджет и экономика SMM', link: '/strategy/economics' },
        ],
      },
      {
        label: 'Контент и работа с авторами',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/content/' },
          {
            label: 'Редакционная программа и форматы',
            collapsed: true,
            items: [
              { label: 'Темы, рубрики и редакционная политика', link: '/content/editorial-policy' },
              { label: 'Идеи для постов и трендвотчинг', link: '/content/ideas-and-trends' },
              { label: 'Тексты, визуал и видео', link: '/content/formats' },
              { label: 'AI-контент и его восприятие', link: '/content/ai-content' },
              { label: 'Креативные концепции и кампании', link: '/content/creative' },
              { label: 'Частота и ритм публикаций', link: '/content/frequency' },
            ],
          },
          {
            label: 'Авторы, эксперты и выпуск',
            collapsed: true,
            items: [
              { label: 'Поиск и привлечение экспертов', link: '/content/experts' },
              { label: 'Интервью и извлечение знаний', link: '/content/expert-interviews' },
              { label: 'Работа с авторами и экспертами: задания, оплата и документы', link: '/content/authors' },
              { label: 'Контент-план и производство', link: '/content/production' },
              { label: 'Редактура, проверка фактов и согласование', link: '/content/editing' },
              { label: 'Переработка контента в разные форматы', link: '/content/repurposing' },
              { label: 'Кросспостинг: публикация на нескольких площадках', link: '/content/crossposting' },
            ],
          },
          {
            label: 'Личный бренд и экспертное продвижение',
            collapsed: true,
            items: [
              { label: 'Личный бренд основателя и сотрудников', link: '/content/personal-brands' },
              { label: 'Экспертное продвижение: публикации, медиа и выступления', link: '/content/expert-promotion' },
            ],
          },
        ],
      },
      {
        label: 'Реклама, блогеры и партнёрства',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/ads/' },
          { label: 'Платное привлечение аудитории', link: '/ads/audience-growth' },
          { label: 'Планирование рекламы и бюджета', link: '/ads/planning' },
          { label: 'Таргетированная реклама', link: '/ads/targeted-ads' },
          { label: 'Посевы и рекламные интеграции', link: '/ads/placements' },
          { label: 'Выбор блогеров и проверка аудитории', link: '/ads/selection' },
          { label: 'Рекламные материалы и размещение', link: '/ads/brief-and-launch' },
          { label: 'Оценка и повторные размещения', link: '/ads/evaluation' },
          { label: 'Амбассадоры и долгосрочные партнёрства', link: '/ads/ambassadors' },
        ],
      },
      {
        label: 'Сообщества и коммуникация',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/community/' },
          { label: 'Развитие сообщества', link: '/community/development' },
          { label: 'Работа с обратной связью', link: '/community/feedback-and-leads' },
          { label: 'Комментарии, сообщения и модерация', link: '/community/moderation' },
          { label: 'Пользовательский контент, отзывы и рекомендации', link: '/community/user-content' },
          { label: 'Клиентский сервис', link: '/community/customer-service' },
          { label: 'Негатив, репутация и кризисы', link: '/community/reputation' },
        ],
      },
      {
        label: 'Воронки и движение аудитории',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/funnels/' },
          { label: 'SMM в запусках и кампаниях', link: '/funnels/launches' },
          { label: 'Перелив аудитории между площадками', link: '/funnels/audience-transfer' },
          { label: 'Знакомство с новым подписчиком', link: '/funnels/onboarding' },
          { label: 'Запуск новой площадки и перенос аудитории', link: '/funnels/migration' },
          { label: 'Удержание и возвращение аудитории', link: '/funnels/retention' },
          { label: 'Продажи в переписке и передача заявок в CRM', link: '/funnels/sales' },
        ],
      },
      {
        label: 'Ключевые показатели и аналитика',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/analytics/' },
          { label: 'Определения и формулы показателей', link: '/analytics/metrics' },
          { label: 'Сбор данных и разметка ссылок', link: '/analytics/tracking' },
          { label: 'Сквозная аналитика и место SMM', link: '/analytics/end-to-end' },
          { label: 'Атрибуция и ограничения выводов', link: '/analytics/attribution' },
          { label: 'Эксперименты и проверка гипотез', link: '/analytics/experiments' },
          { label: 'Качество аудитории по источникам', link: '/analytics/audience-quality' },
          { label: 'Стоимость результата и окупаемость', link: '/analytics/roi' },
          { label: 'Отчёты и сравнение площадок', link: '/analytics/reports' },
          { label: 'Аудит и пересборка SMM', link: '/analytics/audit' },
          { label: 'AI для аналитики и исследований', link: '/analytics/ai-research' },
        ],
      },
      {
        label: 'Организация работы',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/organization/' },
          { label: 'Роли и зоны ответственности', link: '/organization/roles' },
          { label: 'Подрядчики и взаимодействие с отделами', link: '/organization/contractors' },
          { label: 'Производство, согласования и контроль качества', link: '/organization/workflow' },
          { label: 'Календарь, ресурсы и бюджет', link: '/organization/resources' },
          { label: 'Инструменты, автоматизация и ИИ', link: '/organization/tools' },
          { label: 'Отчётность и передача дел', link: '/organization/reporting-and-handover' },
        ],
      },
      {
        label: 'Правовые вопросы и безопасность',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/safety/' },
          { label: 'Права на контент и договорённости с авторами', link: '/safety/content-rights' },
          { label: 'Требования к рекламным размещениям', link: '/safety/advertising' },
          { label: 'Персональные данные и контакты аудитории', link: '/safety/personal-data' },
          { label: 'Доступы, защита и восстановление аккаунтов', link: '/safety/accounts' },
        ],
      },
      {
        label: 'Подкасты: отдельная ветка',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/podcasts/' },
          { label: 'Концепция и форматы', link: '/podcasts/concept' },
          { label: 'Ведущие, гости и подготовка выпусков', link: '/podcasts/hosts-and-guests' },
          { label: 'Запись, монтаж и видеоверсия', link: '/podcasts/production' },
          { label: 'Размещение и продвижение подкаста', link: '/podcasts/distribution' },
          { label: 'Участие в чужих подкастах', link: '/podcasts/guest-appearances' },
          { label: 'Аналитика и монетизация', link: '/podcasts/analytics-and-monetization' },
        ],
      },
    ],
  },
  {
    label: 'Площадки',
    link: '/platforms/',
    items: [
      { label: 'Все площадки', link: '/platforms/' },
      {
        label: 'Соцсети и мессенджеры',
    items: [
          {
            label: 'Telegram',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/telegram' },
              { label: 'Публикация и сопровождение', link: '/platforms/telegram/publishing' },
            ],
          },
          {
            label: 'VK',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/vk' },
              { label: 'Публикация и сопровождение', link: '/platforms/vk/publishing' },
            ],
          },
          {
            label: 'VK Видео',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/vk-video' },
              { label: 'Публикация и сопровождение', link: '/platforms/vk-video/publishing' },
            ],
          },
          {
            label: 'VK Клипы',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/vk-clips' },
              { label: 'Публикация и сопровождение', link: '/platforms/vk-clips/publishing' },
            ],
          },
          {
            label: 'YouTube',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/youtube' },
              { label: 'Публикация и сопровождение', link: '/platforms/youtube/publishing' },
            ],
          },
          {
            label: 'Instagram',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/instagram' },
              { label: 'Публикация и сопровождение', link: '/platforms/instagram/publishing' },
            ],
          },
          {
            label: 'TikTok',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/tiktok' },
              { label: 'Публикация и сопровождение', link: '/platforms/tiktok/publishing' },
            ],
          },
          {
            label: 'Threads',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/threads' },
              { label: 'Публикация и сопровождение', link: '/platforms/threads/publishing' },
            ],
          },
          {
            label: 'X / Twitter',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/twitter' },
              { label: 'Публикация и сопровождение', link: '/platforms/twitter/publishing' },
            ],
          },
          {
            label: 'MAX',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/max' },
              { label: 'Публикация и сопровождение', link: '/platforms/max/publishing' },
            ],
          },
          {
            label: 'Одноклассники',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/ok' },
              { label: 'Публикация и сопровождение', link: '/platforms/ok/publishing' },
            ],
          },
          {
            label: 'Дзен',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/dzen' },
              { label: 'Публикация и сопровождение', link: '/platforms/dzen/publishing' },
            ],
          },
          {
            label: 'Rutube',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/rutube' },
              { label: 'Публикация и сопровождение', link: '/platforms/rutube/publishing' },
            ],
          },
          {
            label: 'Pinterest',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/pinterest' },
              { label: 'Публикация и сопровождение', link: '/platforms/pinterest/publishing' },
            ],
          },
          {
            label: 'TenChat',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/tenchat' },
              { label: 'Публикация и сопровождение', link: '/platforms/tenchat/publishing' },
            ],
          },
          {
            label: 'Сетка',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/setka' },
              { label: 'Публикация и сопровождение', link: '/platforms/setka/publishing' },
            ],
          },
          {
            label: 'Facebook',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/facebook' },
              { label: 'Публикация и сопровождение', link: '/platforms/facebook/publishing' },
            ],
          },
          {
            label: 'LinkedIn',
            collapsed: true,
            items: [
              { label: 'Обзор и возможности', link: '/platforms/linkedin' },
              { label: 'Публикация и сопровождение', link: '/platforms/linkedin/publishing' },
            ],
          },
        ],
      },
      {
        label: 'Контентные платформы и медиа',
    items: [
          { label: 'Обзор раздела', link: '/platforms/media/' },
          { label: 'Хабр', link: '/platforms/media/habr' },
          { label: 'vc.ru', link: '/platforms/media/vc' },
          { label: 'Пикабу', link: '/platforms/media/pikabu' },
          { label: 'DTF', link: '/platforms/media/dtf' },
          { label: 'Spark', link: '/platforms/media/spark' },
          { label: 'Cossa', link: '/platforms/media/cossa' },
          { label: 'Sostav', link: '/platforms/media/sostav' },
          { label: 'Executive.ru', link: '/platforms/media/executive' },
          { label: 'Клерк', link: '/platforms/media/klerk' },
          { label: 'RB.RU', link: '/platforms/media/rb' },
          { label: 'Поиск отраслевых площадок', link: '/platforms/media/industry' },
        ],
      },
    ],
  },
  {
    label: 'Механики',
    link: '/mechanics/',
    items: [
      { label: 'Каталог механик', link: '/mechanics/' },
      {
        label: 'Ссылки и навигация',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/mechanics/links/' },
          { label: 'Ссылки в профиле и публикациях', link: '/mechanics/links/profile' },
          { label: 'Ссылка в комментарии', link: '/mechanics/links/comments' },
          { label: 'Подводка к ссылке и призыв к действию', link: '/mechanics/links/calls-to-action' },
          { label: 'Превью ссылок в соцсетях и мессенджерах', link: '/mechanics/links/previews' },
          { label: 'Закрепы, стартовые материалы и меню', link: '/mechanics/links/pinned-posts' },
          { label: 'Материал или страница после перехода', link: '/mechanics/links/landing' },
        ],
      },
      {
        label: 'Публикации и регулярные касания',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/mechanics/publications/' },
          { label: 'Сторис', link: '/mechanics/publications/stories' },
          { label: 'Треды и цепочки публикаций', link: '/mechanics/publications/threads' },
          { label: 'Серии материалов и рубрики', link: '/mechanics/publications/series' },
          { label: 'Анонсы, напоминания и повторные публикации', link: '/mechanics/publications/reminders' },
          { label: 'Закреплённые посты и комментарии', link: '/mechanics/publications/pinned' },
          { label: 'Комментарии под чужими публикациями', link: '/mechanics/publications/comments' },
        ],
      },
      {
        label: 'Обмен аудиториями и сотрудничество',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/mechanics/partnerships/' },
          { label: 'Обмен постами и взаимопиар', link: '/mechanics/partnerships/post-exchange' },
          { label: 'Рекомендации и подборки каналов', link: '/mechanics/partnerships/recommendations' },
          { label: 'Гостевые посты и совместные серии', link: '/mechanics/partnerships/guest-posts' },
          { label: 'Совместные эфиры и разборы', link: '/mechanics/partnerships/live-events' },
          { label: 'Распространение через тематические чаты', link: '/mechanics/partnerships/chats' },
          { label: 'Реферальные механики', link: '/mechanics/partnerships/referrals' },
        ],
      },
      {
        label: 'Участие аудитории',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/mechanics/participation/' },
          { label: 'Опросы, вопросы и обсуждения', link: '/mechanics/participation/polls' },
          { label: 'Разборы работ подписчиков', link: '/mechanics/participation/reviews' },
          { label: 'Челленджи и конкурсы', link: '/mechanics/participation/challenges' },
          { label: 'Совместное создание контента', link: '/mechanics/participation/co-creation' },
        ],
      },
      {
        label: 'Вовлечение внутри поста',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/mechanics/engagement/' },
          { label: 'Реакции за продолжение и голосование реакциями', link: '/mechanics/engagement/reactions' },
          { label: 'Слово в комментарии за материал', link: '/mechanics/engagement/comment-keyword' },
          { label: 'Репост и отметка друга за бонус', link: '/mechanics/engagement/shares' },
        ],
      },
      {
        label: 'Внешние точки входа и целевые действия',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/mechanics/external/' },
          { label: 'Выступления на конференциях', link: '/mechanics/external/conferences' },
          { label: 'Вебинары, гостевые эфиры и интервью', link: '/mechanics/external/webinars' },
          { label: 'QR-коды и ссылки в сопроводительных материалах', link: '/mechanics/external/qr-and-signatures' },
          { label: 'Полезные материалы за подписку или контакт', link: '/mechanics/external/lead-magnets' },
          { label: 'Регистрация, обращение, заявка и покупка', link: '/mechanics/external/conversion' },
        ],
      },
    ],
  },
  {
    label: 'Справочник',
    link: '/templates/',
    items: [
      {
        label: 'Шаблоны',
        collapsed: true,
        items: [
          { label: 'Обзор раздела', link: '/templates/' },
          { label: 'Стратегия на одной странице', link: '/templates/strategy' },
          { label: 'Карта показателей', link: '/templates/measurement' },
          { label: 'Чек-лист аудита', link: '/templates/audit' },
          { label: 'Контент-план', link: '/templates/content-plan' },
          { label: 'Бриф для автора или подрядчика', link: '/templates/brief' },
          { label: 'Отчёт по SMM', link: '/templates/report' },
        ],
      },
      { label: 'Глоссарий', link: '/glossary' },
    ],
  },
]

export const linksOf = (items: MenuItem[]): string[] =>
  items.flatMap((item) => ('link' in item ? [item.link] : linksOf(item.items)))

/** Раздел, в меню которого есть страница. */
export const sectionOf = (path: string) => sections.find(({ items }) => linksOf(items).includes(path))
