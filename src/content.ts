export const profile = {
  name: "Lin", role: "UI / UX Designer",
  intro: "把复杂的问题，设计成清晰、自然、有温度的体验。",
  bio: "专注于数字产品与品牌体验，擅长从业务目标出发，将研究、交互与视觉系统连接成可落地的产品方案。",
  location: "Shanghai · Available for opportunities", email: "hello@example.com", resume: "./resume.pdf",
};
export type Project = { id:string; index:string; title:string; category:string; year:string; summary:string; description:string; role:string; duration:string; impact:string; image:string; color:string; accent:string };
export const projects: Project[] = [
  { id:"atlas",index:"01",title:"Atlas 智能工作台",category:"B2B PRODUCT · UX/UI",year:"2026",summary:"为跨团队协作重新设计复杂的信息流，让每个人更快找到下一步。",description:"从访谈与任务分析开始，重构信息架构、核心工作流与组件规范。此处可替换为你的项目背景、设计判断和最终方案。",role:"Lead UI/UX Designer",duration:"12 weeks",impact:"核心任务耗时 -38%",image:"",color:"#c7d5c0",accent:"#194b36" },
  { id:"mori",index:"02",title:"Mori 健康管理",category:"MOBILE APP · PRODUCT DESIGN",year:"2025",summary:"把每日健康数据变成简单、可执行的行动建议。",description:"围绕用户的每日健康决策，设计轻量记录、趋势洞察与个性化建议体验。这里适合展示关键流程与交互演示。",role:"Product Designer",duration:"8 weeks",impact:"次月留存 +21%",image:"",color:"#d9c9ee",accent:"#51337b" },
  { id:"nook",index:"03",title:"Nook 品牌与电商",category:"E-COMMERCE · VISUAL SYSTEM",year:"2025",summary:"建立兼具编辑感与转化效率的生活方式品牌体验。",description:"从品牌视觉语言延展到网站组件与营销页面，形成一致且易维护的设计系统。这里可替换为品牌稿和页面设计。",role:"Visual & UI Designer",duration:"6 weeks",impact:"转化率 +17%",image:"",color:"#f1c9b9",accent:"#7a3427" }
];
