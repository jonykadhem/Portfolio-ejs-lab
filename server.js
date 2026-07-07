// to import express packege and morgan to our server
const express = require('express')
const morgan = require('morgan')
const path = require('path')
const { title } = require('process')
//to use express & morgan
const app = express()
app.use(express.static(path.join(__dirname, "public")))
app.use(morgan('dev'))

///////////////////////////////////////////////////////////////////////
const skills = [
  {
    id: 1,
    name: 'HTML',
    category: 'Frontend',
    level: 'Beginner',
    description: 'I can use semantic HTML to structure a web page.'
  },
  {
    id: 2,
    name: 'CSS',
    category: 'Frontend',
    level: 'Beginner',
    description: 'I can style pages using selectors, colors, spacing, and layout.'
  },
  {
    id: 3,
    name: 'JavaScript',
    category: 'Programming',
    level: 'Beginner',
    description: 'I can use variables, functions, conditionals, loops, arrays, and objects.'
  },
  {
    id: 4,
    name: 'DOM Manipulation',
    category: 'Frontend',
    level: 'Beginner',
    description: 'I can select elements and respond to user events.'
  },
  {
    id: 5,
    name: 'Express',
    category: 'Backend',
    level: 'Learning',
    description: 'I can create server routes and send responses to the browser.'
  },
  {
    id: 6,
    name: 'EJS',
    category: 'Backend',
    level: 'Learning',
    description: 'I can render dynamic HTML pages using server data.'
  },
  {
    id: 6,
    name: 'Java',
    category: 'Backend',
    level: 'Beginner',
    description: 'i now the basic fundemantels of Java programing'
  },
  {
    id: 6,
    name: 'Flutter.dart',
    category: 'Backend,Frontend',
    level: 'intermediate',
    description: 'I can build applications using Flutter.dart and Flutter widgets'
  }
];
const projects = [
  {
    id: 1,
    image: '/images/kidsGame.PNG',
    title: 'Kids Learning Game',
    description: 'A browser-based game built with HTML, CSS, and JavaScript, to help teaching Kids about Alphabets, Numbers, Colors and Animals ',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Interactive buttons',
      'Score tracking',
      'Win or lose message',
      'Questions randomising'
    ],
    status: 'Completed',
    reflection: 'This project helped me practice DOM manipulation and event listeners.'
  },
  {
    id: 2,
    title: 'XO Game',
    image: '/images/rock.png',
    description: 'A two-player Tic Tac Toe game where users take turns placing X and O.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Player turns',
      'Win condition checking',
      'Reset button'
    ],
    status: 'Completed',
    reflection: 'This project helped me understand arrays, indexes, and game logic.'
  },
  {
    id: 3,
    title: 'Rock Paper Scissors',
    image: '/images/rock.png',
    description: 'A game where the player competes against the computer.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Random computer choice',
      'Player choice buttons',
      'Round result display'
    ],
    status: 'Completed',
    reflection: 'This project helped me practice conditionals and functions.'
  },
  {
    id: 4,
    title: 'AutoGo',
    image: '/images/autoGo app.jpeg',
    description: 'A mobile application that helps car owners search for car parts and two trucks',
    technologies: ['Flutter', 'Firebase'],
    features: [
      'Search Systems',
      'Ordaring System',
      'Login And Registration'
    ],
    status: 'Completed',
    reflection: 'This project helped me learn how to develope mobile applications'
  }
];
/////////////////////////////////////////////////////////////////

app.get('/', (req, res) => {
    res.render('home.ejs', {
        title: 'Home'
    })
})

app.get('/skills', (req, res) => {
    res.render('skills.ejs', {
        skillsArr: skills,
        title: 'Skills',
    })
})
app.get('/projects', (req, res) => {
    res.render('projects.ejs',{
        projectsArr: projects,
        title: 'Projects'
    })
})
app.get('/projects/:projectId', (req, res) => {
    const projectId = Number(req.params.projectId)
    res.render('projects-show.ejs',{
       projectArr: projects.filter(project =>projectId === project.id),
       title: projects[projectId -1].title
    })
    })


app.listen(3000, function () {
    console.log('Listening on port 3000')
})