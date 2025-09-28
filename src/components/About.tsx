const About = () => {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Sobre Mim
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Sou um programador dedicado e estudante de Ciência da Computação, com experiência prática em diversas linguagens, frameworks e tecnologias. Minha principal expertise é em <span className="text-primary font-semibold">Python com Django</span>, desenvolvendo soluções web robustas e escaláveis.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Tenho também forte interesse por desenvolvimento front-end e um background sólido em vendas e atendimento ao público, o que aprimorou minhas habilidades de comunicação e resolução de problemas.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Possuo experiência com <span className="text-accent font-semibold">DevOps e automação</span>, utilizando Docker, Microsoft Azure, Google Cloud (GCloud) e n8n, garantindo integração, automação de processos, orquestração de workflows e escalabilidade de ambientes.
              </p>
            </div>
            
            <div className="tech-card">
              <h3 className="text-xl font-semibold mb-6 text-primary">Experiência Acadêmica</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Ciência da Computação</strong> - Formação em andamento com foco em desenvolvimento de software
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Projetos Práticos</strong> - Experiência em trabalho em equipe e desenvolvimento de soluções funcionais
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-tech-purple rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Atendimento ao Cliente</strong> - Background em vendas aprimorou habilidades de comunicação
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;