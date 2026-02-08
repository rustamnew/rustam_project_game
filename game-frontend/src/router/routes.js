const HomePage = () => import('pages/HomePage.vue')
const LoginPage = () => import('pages/LoginPage.vue')
const GamePage = () => import('pages/GamePage.vue')
const GameListPage = () => import('pages/GameListPage.vue')
const AboutPage = () => import('pages/AboutPage.vue')

const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { 
        path: '', 
        component: HomePage,
        meta: { requiresAuth: false } 
      },
      { 
        path: 'about',
        component: AboutPage,
        meta: { requiresAuth: false } 
      },
      { 
        path: 'game', // /game - показывает список игр в MainLayout
        component: GameListPage,
        meta: { requiresAuth: false } 
      },
    ],
  },
  { 
    path: '/login', 
    component: () => import('layouts/EmptyLayout.vue'),
    children: [
      { 
        path: '', 
        component: LoginPage,
        meta: { requiresAuth: false } 
      }
    ],
  },
  { 
    path: '/game/:game_name', 
    component: () => import('layouts/GameLayout.vue'), 
    children: [
      { 
        path: '', // /game/:game_name
        component: GamePage,
        meta: { requiresAuth: false },
        props: true
      },
      { 
        path: ':game_id', // /game/:game_name/:game_id  
        component: GamePage,
        meta: { requiresAuth: false },
        props: true
      },
    ],
  },
  
  {
    path: '/:pathMatch(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes

