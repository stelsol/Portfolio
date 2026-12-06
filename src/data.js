export const contacts = {
  github: "https://github.com/stelsol",
  linkedin: "https://www.linkedin.com/in/lucas-k-rocha",
  email: "lucaskauarocha16@gmail.com",
};

export const skills = [
  "React",
  "React Router",
  "JavaScript",
  "Tailwind CSS",
  "HTML & CSS",
  "Vite",
  "Git",
  "GitHub",
];

export const projects = [
  {
    slug: "promovale",
    name: "PromoVale",
    tags: ["HTML", "CSS", "JavaScript", "Web Design"],
    repo: "https://github.com/stelsol/PromoVale",
    demo: "https://stelsol.github.io/PromoVale/",
    images: [
      "./projects/promovale.png",
      "./projects/promovale-2.png",
      "./projects/promovale-3.png",
      "./projects/promovale-4.png",
    ],
    summary: {
      pt: "Plataforma que reúne promoções de mercados da região para comparar preços. Foi meu TCC do curso de Web Design do Senac.",
      en: "A platform that gathers promotions from local markets so people can compare prices. It was my final project (TCC) for the Web Design course at Senac.",
    },
    built: {
      pt: [
        "Cadastro e exibição de promoções.",
        "Listagem das ofertas disponíveis, organizadas por produto e por mercado.",
        "Comparação de preços entre os estabelecimentos.",
        "Interface pensada para ser simples e fácil de navegar.",
      ],
      en: [
        "Promotion registration and display.",
        "List of available offers, organized by product and by market.",
        "Price comparison between stores.",
        "An interface designed to be simple and easy to navigate.",
      ],
    },
    learned: {
      pt: [
        "Estruturar páginas com HTML e deixar o visual responsivo com CSS.",
        "Manipular elementos da página com JavaScript.",
        "Pensar na experiência de quem usa (UX) e criar uma solução para um problema real da comunidade.",
      ],
      en: [
        "Structuring pages with HTML and making the layout responsive with CSS.",
        "Manipulating page elements with JavaScript.",
        "Thinking about the user experience (UX) and building a solution for a real community problem.",
      ],
    },
  },
  {
    slug: "gerador-de-boletim",
    name: "Gerador de Boletim",
    tags: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/stelsol/Gerador_Boletim",
    demo: "https://stelsol.github.io/Gerador_Boletim/",
    images: [],
    summary: {
      pt: "Sistema que cadastra matérias, notas e faltas e gera o boletim do aluno com a média final e a situação em cada matéria.",
      en: "A system that registers subjects, grades and absences and generates the student's report card with the final average and the status in each subject.",
    },
    built: {
      pt: [
        "Cadastro de matérias com nota e faltas, com aviso quando algum campo fica vazio.",
        "Verificação automática de aprovação ou reprovação em cada matéria.",
        "Cálculo da média final e geração do boletim na tela, de forma dinâmica.",
        "Limpeza dos campos depois de adicionar cada matéria e depois de gerar o boletim.",
      ],
      en: [
        "Subject registration with grade and absences, with a warning when a field is empty.",
        "Automatic approved or failed check for each subject.",
        "Final average calculation and dynamic report card generation on screen.",
        "Fields are cleared after adding each subject and after generating the report card.",
      ],
    },
    learned: {
      pt: [
        "Manipular o DOM e criar elementos HTML com JavaScript.",
        "Guardar os dados em arrays e objetos e percorrer com laços de repetição.",
        "Validar formulários e dar feedback para quem está usando.",
      ],
      en: [
        "Manipulating the DOM and creating HTML elements with JavaScript.",
        "Storing data in arrays and objects and looping through them.",
        "Validating forms and giving feedback to the user.",
      ],
    },
  },
  {
    slug: "calculadora",
    name: "Calculadora",
    tags: ["HTML", "JavaScript", "Bootstrap", "Tailwind CSS"],
    repo: "https://github.com/stelsol/Calculadora",
    demo: "https://stelsol.github.io/Calculadora/",
    images: [],
    summary: {
      pt: "Calculadora responsiva feita para praticar JavaScript, manipulação do DOM e lógica de programação.",
      en: "A responsive calculator built to practice JavaScript, DOM manipulation and programming logic.",
    },
    built: {
      pt: [
        "Soma, subtração, multiplicação e divisão.",
        "Botões para limpar a tela e apagar o último caractere.",
        "Exibição dinâmica dos cálculos conforme o uso.",
        "Layout responsivo para diferentes tamanhos de tela.",
      ],
      en: [
        "Addition, subtraction, multiplication and division.",
        "Buttons to clear the screen and delete the last character.",
        "Dynamic display of the calculations as you type.",
        "Responsive layout for different screen sizes.",
      ],
    },
    learned: {
      pt: [
        "Manipular o DOM e tratar eventos de clique.",
        "Organizar a lógica das operações matemáticas.",
        "Combinar Bootstrap e Tailwind CSS na mesma interface.",
      ],
      en: [
        "Manipulating the DOM and handling click events.",
        "Organizing the logic of the math operations.",
        "Combining Bootstrap and Tailwind CSS in the same interface.",
      ],
    },
  },
  {
    slug: "clube-do-burrinho",
    name: "Clube do Burrinho",
    tags: ["React", "React Router", "Git"],
    repo: "https://github.com/stelsol/ProjetoSenac",
    demo: null,
    images: [],
    summary: {
      pt: 'Projeto em grupo do Senac com páginas de login, cadastro, perfil e "Sobre Nós".',
      en: 'Senac group project with login, sign-up, profile and "About Us" pages.',
    },
    built: {
      pt: [
        'Página "Sobre Nós" com cinco componentes React, entregue por branch e Pull Request.',
        "Telas de Login, Cadastro e Perfil com componentes como AuthLayout, FormField e ProfileForm.",
        "Navegação entre as telas de autenticação com React Router (useNavigate).",
        "Merge da branch de uma colega durante o fluxo de Git e GitHub do grupo.",
      ],
      en: [
        '"About Us" page with five React components, delivered through a branch and Pull Request.',
        "Login, Sign-up and Profile screens with components like AuthLayout, FormField and ProfileForm.",
        "Navigation between the auth screens with React Router (useNavigate).",
        "Merged a teammate's branch during the group's Git and GitHub workflow.",
      ],
    },
    learned: {
      pt: [
        'Inputs controlados com useState e por que o type="reset" não funciona com eles.',
        "Resolver rotas que não batiam e conflitos de credenciais do Git no Windows.",
        "Como separar front-end e back-end e como funciona um fluxo de autenticação.",
      ],
      en: [
        'Controlled inputs with useState and why type="reset" does not work with them.',
        "Fixing route mismatches and Git credential conflicts on Windows.",
        "How front end and back end are separated and how an auth flow works.",
      ],
    },
  },
  {
    slug: "caderno-de-estudos",
    name: "Caderno de Estudos",
    tags: ["React", "Tailwind CSS", "React Router"],
    repo: "https://github.com/stelsol/Caderno-estudos",
    demo: null,
    images: [],
    summary: {
      pt: "Em andamento: app para organizar meus estudos em cadernos, com login, cadastro e busca por assunto.",
      en: "In progress: an app to organize my studies into notebooks, with login, sign-up and search by subject.",
    },
    built: {
      pt: [
        "Telas de login e cadastro e um layout com menu lateral.",
        "Navegação entre as páginas com React Router.",
        "Página de cadernos com busca por título e filtro por assunto.",
        "Cards e telas montados em vários componentes reutilizáveis, com dados vindos de arquivos JSON.",
      ],
      en: [
        "Login and sign-up screens and a layout with a side menu.",
        "Navigation between pages with React Router.",
        "Notebooks page with search by title and filter by subject.",
        "Cards and screens built from many reusable components, with data coming from JSON files.",
      ],
    },
    learned: {
      pt: [
        "Controlar busca e filtro com useState e filtrar listas na tela.",
        "Dividir uma interface em componentes e organizar as pastas do projeto.",
        "Estilizar tudo com Tailwind CSS.",
      ],
      en: [
        "Handling search and filters with useState and filtering lists on screen.",
        "Splitting an interface into components and organizing the project folders.",
        "Styling everything with Tailwind CSS.",
      ],
    },
  },
  {
    slug: "app-git04",
    name: "App Git04",
    tags: ["React", "Git", "GitHub"],
    repo: "https://github.com/gpcsantos/app-git04",
    demo: null,
    images: [],
    summary: {
      pt: "Projeto em grupo em React para praticar o trabalho em equipe com Git: branches, merges e revisão.",
      en: "Group React project to practice teamwork with Git: branches, merges and review.",
    },
    built: {
      pt: [
        "Resolução de conflitos de merge em vários arquivos.",
        "Padronização do projeto no npm, removendo o yarn.lock.",
        "Correção de um import do React Router perdido durante um merge.",
      ],
      en: [
        "Resolved merge conflicts across several files.",
        "Standardized the project on npm by removing yarn.lock.",
        "Fixed a React Router import lost during a merge.",
      ],
    },
    learned: {
      pt: [
        "Fluxo da turma: Pull Request da branch pessoal para a release e depois para a main.",
        "Publicação do projeto no Render e no InfinityFree.",
        "Como funciona o rastreamento de branches e o push para outra branch remota.",
      ],
      en: [
        "The class workflow: Pull Request from a personal branch to release, then to main.",
        "Deploying the project to Render and InfinityFree.",
        "How branch tracking works and pushing to a different remote branch.",
      ],
    },
  },
];

export const t = {
  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      projects: "Projetos",
      contact: "Contato",
    },
    title: " Desenvolvedora web",
    tagline: "Cada projeto é uma aula nova!",
    about: "Sobre mim",
    aboutText: [
      "Tenho 22 anos, sou de Taubaté (SP) e sou tecnóloga em Análise e Desenvolvimento de Sistemas pela Fatec",
      "No Senac, fiz cursos de desenvolvimento web, web designer e manutenção de microcomputadores. Por isso eu olho para a tecnologia dos dois lados: o design que as pessoas veem e a máquina por trás.",
      "Também completo minha formação com cursos online em várias instituições e sigo estudando por conta própria.",
      "Hoje estou focada em desenvolvimento web, construindo projetos reais e testando novas tecnologias a cada entrega.",
    ],
    projects: "Projetos",
    projectsText: "Toque em um projeto para ver o que eu fiz e o que aprendi.",
    open: "Ver projeto",
    contact: "Contato",
    contactText:
      "Quer ver meu código ou trocar uma ideia sobre desenvolvimento web? Me chama por aqui.",
    email: "E-mail",
    back: "Voltar aos projetos",
    built: "O que eu fiz",
    learned: "O que aprendi",
    gallery: "Prints do projeto",
    close: "Fechar",
    zoom: "Ampliar print",
    repo: "Ver código no GitHub",
    demo: "Ver site no ar",
    next: "Próximo projeto",
    footer: " Feito por Stelsol ",
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      contact: "Contact",
    },
    title: "web developer",
    tagline: "Every project is a new lesson",
    about: "About me",
    aboutText: [
      "I'm 22, from Taubaté (SP), with a degree in Systems Analysis and Development from Fatec.",
      "At Senac, I took courses in web development, web design and computer maintenance. That's why I look at technology from both sides: the design people see and the machine behind it.",
      "I also keep building my skills with online courses from different institutions and keep studying on my own.",
      "Right now I'm focused on web development, building real projects and trying new technologies with each delivery.",
    ],
    projects: "Projects",
    projectsText: "Tap a project to see what I did and what I learned.",
    open: "View project",
    contact: "Contact",
    contactText:
      "Want to see my code or chat about web development? Reach me here.",
    email: "Email",
    back: "Back to projects",
    built: "What I did",
    learned: "What I learned",
    gallery: "Project screenshots",
    close: "Close",
    zoom: "Enlarge screenshot",
    repo: "View code on GitHub",
    demo: "View live site",
    next: "Next project",
    footer: " Made by Stelsol ",
  },
};
