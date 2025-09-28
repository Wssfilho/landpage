import { Code, Database, Cloud, Cog } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: "Linguagens & Frameworks",
      color: "text-primary",
      skills: [
        { name: "Python & Django", level: "Avançado", description: "APIs RESTful, otimização de desempenho" },
        { name: "C", level: "Intermediário", description: "Programação de baixo nível, sistemas embarcados" },
        { name: "Java & Java Swing", level: "Intermediário", description: "Aplicações corporativas, interfaces gráficas" },
        { name: "HTML, CSS & Next.js", level: "Intermediário", description: "Interfaces modernas, prototipagem com Figma" },
      ]
    },
    {
      icon: Database,
      title: "Bancos de Dados",
      color: "text-accent",
      skills: [
        { name: "Modelagem de Dados", level: "Avançado", description: "Estruturação eficiente de bancos relacionais" },
        { name: "Otimização de Consultas", level: "Intermediário", description: "Performance e índices" },
        { name: "Administração", level: "Intermediário", description: "Manutenção e backup de dados" },
      ]
    },
    {
      icon: Cloud,
      title: "DevOps & Cloud",
      color: "text-tech-purple",
      skills: [
        { name: "Docker", level: "Avançado", description: "Containerização e orquestração" },
        { name: "Microsoft Azure", level: "Intermediário", description: "Deploy e gerenciamento na nuvem" },
        { name: "Google Cloud", level: "Intermediário", description: "Serviços GCP para aplicações" },
        { name: "Automação de Deploys", level: "Avançado", description: "CI/CD e automação" },
      ]
    },
    {
      icon: Cog,
      title: "Automação & Ferramentas",
      color: "text-tech-cyan",
      skills: [
        { name: "n8n", level: "Avançado", description: "Orquestração de workflows complexos" },
        { name: "Automação de Processos", level: "Avançado", description: "Integração de sistemas e APIs" },
        { name: "Git & Versionamento", level: "Avançado", description: "Controle de versão e colaboração" },
      ]
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Minhas Habilidades
          </h2>
          <p className="text-xl text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
            Experiência técnica diversificada em desenvolvimento, infraestrutura e automação
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="tech-card">
                <div className="flex items-center space-x-3 mb-6">
                  <category.icon className={`w-8 h-8 ${category.color}`} />
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="border-l-2 border-primary/20 pl-4 py-2">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-semibold text-foreground">{skill.name}</h4>
                        <span className={`text-sm px-2 py-1 rounded-full bg-primary/10 ${category.color} font-medium`}>
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{skill.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;