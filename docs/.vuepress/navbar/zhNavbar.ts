import { navbar } from 'vuepress-theme-hope'

const hostname = 'https://blog.jeacsonsnake.com';

export const zhNavbarConfig = navbar([{
    text: '主页',
    link: '/',
    icon: 'house'
},
// {
//     text: 'Wiki',
//     link: '/wiki/',
//     icon: 'atom'
// },
{
    text: '学习笔记',
    link: '/learningNote/',
    icon: "paper-pen"
},
{
    text: '踩坑心得',
    link: '/postMortem/',
    icon: "diagram-next"
},
{
    text: '记录随笔',
    link: '/complain_diary/',
    icon: "signature"
},
// {
//     text: "AI行业分析报告",
//     link: "/Scheduled_Automatic_AI_Industry_Analysis_Report/",
//     icon: "envelopes-bulk",
// },
{
    text: '项目',
    icon: 'project',
    children: [
        {
            text: '博客内置项目',
            children: [
                {
                    text: ' LLM Agent 专用 Wiki',
                    link: '/wiki/',
                    icon: 'atom'
                },
                {
                    text: ' AI行业分析报告',
                    link: 'Scheduled_Automatic_AI_Industry_Analysis_Report/',
                    icon: "envelopes-bulk"
                }
            ]
        },
        {
            text: '个人项目',
            children: [
                {
                    text: ' 博饼游戏',
                    link: 'https://bobing.jeacsonsnake.com/',
                    icon: "dice"

                },
            ]
        }
    ]
},
{
    text: '外部链接',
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
            link: 'https://github.com/JeacsonSnake/JeacsonBlog'
        },
    ]
},
{
    text: '关于',
    link: '/about/',
    icon: "circle-info"
},
])