import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, MessageSquare } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Vamos Conversar?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Busco oportunidades de estágio ou posições juniores onde possa aplicar meus conhecimentos e evoluir profissionalmente. Vamos nos conectar e explorar como posso ajudar a impulsionar suas ideias e projetos.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="tech-card text-left">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <MessageSquare className="w-6 h-6 text-primary mr-3" />
                Pronto para Contribuir
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Desenvolvimento de aplicações web com Python/Django
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Automação de processos e workflows
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-tech-purple rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Integração de sistemas e APIs
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-tech-cyan rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  DevOps e containerização
                </li>
              </ul>
            </div>
            
            <div className="tech-card text-left">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Mail className="w-6 h-6 text-primary mr-3" />
                Entre em Contato
              </h3>
              <p className="text-muted-foreground mb-6">
                Estou sempre aberto a novas oportunidades e conexões. Vamos discutir como posso contribuir para o seu projeto ou equipe.
              </p>
              
              <div className="flex flex-col space-y-3">
                <Button 
                  variant="outline" 
                  className="justify-start hover:bg-primary/10 transition-all duration-300"
                  onClick={() => window.open('mailto:wilson.santos@exemplo.com')}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Enviar Email
                </Button>
                <Button 
                  variant="outline" 
                  className="justify-start hover:bg-primary/10 transition-all duration-300"
                  onClick={() => window.open('https://www.linkedin.com/in/willson-silva-3b7302292/', '_blank')}
                >
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </Button>
                <Button 
                  variant="outline" 
                  className="justify-start hover:bg-primary/10 transition-all duration-300"
                  onClick={() => window.open('https://github.com/Wssfilho', '_blank')}
                >
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </Button>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <Button 
              size="lg" 
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300 font-medium px-12 py-4 text-lg"
              onClick={() => window.open('mailto:wilson.santos@exemplo.com')}
            >
              Iniciar Conversa
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;