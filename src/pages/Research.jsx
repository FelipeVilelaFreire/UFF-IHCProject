import Hero from '../components/sections/Hero';
import TimelineResearch from '../components/ui/research/TimelineResearch';
import Button from '../components/ui/Button';
import './Research.css';

const Research = () => {
  const timelineItems = [
    {
      title: 'Imersão',
      description: 'Compreensão profunda do problema através de pesquisas exploratórias e análise do contexto',
      date: 'Agosto/Setembro - Semana 1-5',
      icon: '🔍',
      deliverables: ['Desk Research', 'CSD Matrix', 'Análise Competitiva', 'Entrevistas Qualitativas', 'Questionário Quantitativo']
    },
    {
      title: 'Ideação',
      description: 'Síntese dos dados coletados e geração de soluções criativas para os problemas identificados',
      date: 'Setembro/Outubro - Semana 6-10',
      icon: '💡',
      deliverables: ['Personas', 'Cenários', 'Crazy 4', 'Modelo de Tarefas', 'Protótipo Alta Fidelidade']
    },
    {
      title: 'Avaliação',
      description: 'Validação da solução através de métodos de avaliação de usabilidade com usuários reais',
      date: 'Novembro/Dezembro - Semana 11-14',
      icon: '✅',
      deliverables: ['Avaliação Heurística', 'First Click Test', 'Percurso Cognitivo', 'Entrega final do site']
    }
  ];

  return (
    <div className="research-page">
      <Hero 
        title="Metodologia de Pesquisa"
        subtitle="Entendendo as necessidades reais dos usuários através de métodos científicos"
        showScrollIndicator={true}
      />

      <section className="section timeline-section">
        <div className="container">
          <h2 className="section-title">Roadmap do Projeto</h2>

          <div className="roadmap-intro">
            <p className="roadmap-intro-text">
              O desenvolvimento do HobbyLocal seguiu uma metodologia organizada em três grandes momentos: Imersão, Ideação e Avaliação. Essa divisão nos permitiu trabalhar de forma estruturada, sempre colocando as necessidades dos usuários no centro de cada decisão tomada ao longo da disciplina de IHC.
            </p>

            <p className="roadmap-intro-text">
              No primeiro momento, dedicamos nossos esforços a entender a fundo o contexto e os desafios enfrentados pelos potenciários usuários da plataforma. Estruturamos nosso How Might We como ponto de partida para delimitar o escopo do problema. Conduzimos pesquisas exploratórias envolvendo entrevistas qualitativas e questionários quantitativos, além de realizar uma análise competitiva detalhada para mapear o que já existe no mercado. Esse trabalho investigativo foi fundamental para que pudéssemos embasar nossas decisões futuras em evidências concretas e não apenas em suposições.
            </p>

            <p className="roadmap-intro-text">
              A partir dos aprendizados da fase anterior, partimos para a concepção de soluções concretas. Desenvolvemos Personas que representam os diferentes tipos de usuários que nossa plataforma atende, acompanhadas de Cenários-Problema que ilustram situações reais de uso. Exploramos alternativas criativas por meio da técnica Crazy 4 e organizamos as interações através de um Modelo de Tarefas bem definido. Todo esse trabalho culminou na criação do protótipo de alta fidelidade da solução proposta.
            </p>

            <p className="roadmap-intro-text">
              Na fase final, concentramos nossos esforços em validar e refinar o que foi construído. Realizamos uma Avaliação Heurística minuciosa para verificar se a interface segue boas práticas de usabilidade. Aplicamos o teste First Click para confirmar se os elementos da interface são facilmente localizáveis pelos usuários quando precisam realizar tarefas específicas. Completamos essa análise com o Percurso Cognitivo, que nos permitiu entender o raciocínio dos usuários durante a navegação. Esses métodos revelaram oportunidades de melhoria importantes para tornar a experiência mais fluida e satisfatória.
            </p>
          </div>

          <TimelineResearch items={timelineItems} />
        </div>
      </section>

      <section className="section participate-section">
        <div className="container text-center">
          <h2 className="section-title">Participe da Nossa Pesquisa</h2>
          <p className="section-subtitle">
            Sua opinião é fundamental para melhorarmos nossa solução. 
            O questionário leva apenas 5 minutos!
          </p>
          
          <div className="participate-buttons">
            <Button
              href="https://docs.google.com/forms/d/e/1FAIpQLSdcJsfhgdCOWDCbIlXJ0CVo-ryip9Tfv1PP2wQkX6xq720KHQ/viewform"
              size="large"
              variant="primary"
            >
              Responder Questionário
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Research;