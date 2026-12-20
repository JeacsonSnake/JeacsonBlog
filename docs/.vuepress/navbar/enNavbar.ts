import { navbar } from 'vuepress-theme-hope'

const hostname = 'https://blog.jeacsonsnake.com';

export const enNavbarConfig = navbar([{
    text: 'Home',
    link: '/en/',
    icon: 'house'
},
{
    text: 'Learning Note',
    link: '/en/learningNote/',
    icon: "paper-pen"
},
{
    text: 'Post Mortem',
    link: '/en/postMortem/',
    icon: "diagram-next"
},
// {
//     text: "AI Industry Analysis Report",
//     link: "/en/Scheduled_Automatic_AI_Industry_Analysis_Report/",
//     icon: "envelopes-bulk",
// },
{
    text: 'Project',
    icon: 'project',
    children: [
        {
            text: 'Blog-integrated projects',
            children: [
                {
                    text: " Wiki, LLM Agent's CUSTOM (written in Chinese)",
                    link: '/wiki/',
                    icon: 'atom'
                },
                {
                    text: ' AI Industry Analysis Report',
                    link: '/en/Scheduled_Automatic_AI_Industry_Analysis_Report/',
                    icon: "envelopes-bulk"
                }
            ]
        },
        {
            text: 'Self-written project',
            children: [
                {
                    text: ' Bobing Game',
                    link: 'https://bobing.jeacsonsnake.com/',
                    icon: "dice"

                },
            ]
        }
    ]
},
{
    text: 'External links',
    icon: 'api',
    children: [
        {
            text: "RSS",
            icon: "rss",
            link: `${hostname}/rss.xml`,
        },
        {
            text: 'Github',
            icon: "github",
            link: 'https://Github.com'
        },
    ]
},
{
    text: 'About',
    link: '/en/about/',
    icon: "circle-info"
},
])