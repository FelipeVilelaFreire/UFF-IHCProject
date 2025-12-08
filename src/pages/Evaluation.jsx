import Hero from '../components/sections/Hero';
import Button from '../components/ui/Button';
import './Evaluation.css';

const Evaluation = () => {
  return (
    <div className="evaluation-page">
      <Hero
        title="Avaliação do Protótipo"
        subtitle="Validando a usabilidade e experiência do usuário através de métodos de avaliação"
        showScrollIndicator={true}
      />

      {/* Seção 1: Avaliação Heurística */}
      <section className="section heuristic-section">
        <div className="container">
          <h2 className="section-title">1. Avaliação Heurística</h2>

          <div className="method-explanation">
            <p>
              A avaliação heurística é um método de inspeção onde especialistas analisam
              uma interface utilizando diretrizes pré-estabelecidas para detectar problemas
              de usabilidade. Os avaliadores examinam a interface, identificam violações
              e as classificam por gravidade, justificando os problemas encontrados e
              sugerindo melhorias.
            </p>
            <p>
              Nesta etapa, cada integrante da equipe realizou uma avaliação heurística
              individual do protótipo, baseando-se nas tarefas definidas anteriormente.
              Para cada tela, foram analisadas possíveis violações às 10 heurísticas de
              Nielsen. Em seguida, realizamos a consolidação dos resultados obtidos.
            </p>
          </div>

          <div className="heuristic-images-grid">
            <img src="/avaliacao/1.png" alt="Avaliação Heurística - Tela 1" />
            <img src="/avaliacao/2.png" alt="Avaliação Heurística - Tela 2" />
            <img src="/avaliacao/3.png" alt="Avaliação Heurística - Tela 3" />
          </div>

          <div className="heuristic-analysis">
            <h3 className="analysis-title">Análise dos Resultados Obtidos</h3>
            <div className="analysis-text">
              <p>
                A inspeção heurística revelou um conjunto significativo de barreiras de usabilidade na interface do "HobbyLocal", totalizando 30 problemas identificados pelos avaliadores. A análise qualitativa das falhas aponta para desafios críticos em quatro eixos principais:
              </p>
              <p>
                <strong>Visibilidade e Feedback (Heurística #1):</strong> A falha mais recorrente, com 6 ocorrências. O sistema frequentemente falha em comunicar seu estado atual, seja pela ausência de feedback ao clicar em botões (ex: "Juntar-se"), falta de indicadores de progresso no cadastro ou a invisibilidade do status de segurança "Modo Vênus". Isso gera incerteza e pode levar ao abandono da tarefa.
              </p>
              <p>
                <strong>Controle e Liberdade (Heurística #3):</strong> Com 7 ocorrências, é a heurística mais violada. O fluxo de onboarding rígido (sem opção de "Pular"), a ausência de botões de "Voltar" em telas críticas e a execução imediata de ações sem confirmação aprisionam o usuário em caminhos indesejados.
              </p>
              <p>
                <strong>Consistência e Padrões (Heurística #4):</strong> Identificamos inconsistências na linguagem (termos em inglês misturados com português) e quebra de padrões de navegação esperados, como a ausência de uma barra de busca direta na Home, obrigando o usuário a uma exploração manual pouco eficiente.
              </p>
              <p>
                <strong>Segurança e Prevenção de Erros (Heurística #5 e #9):</strong> Embora menos frequentes em número absoluto, as falhas aqui são graves. A ativação de modos de segurança sem verificação prévia e a inscrição em eventos sem confirmação expõem o usuário a riscos reais e financeiros.
              </p>
              <p>
                A distribuição de gravidade é um ponto de atenção imediata: quase metade das falhas (46,7%) são de gravidade "Pequena", o que sugere um "polimento" insuficiente da interface. No entanto, o dado mais alarmante é que 36,7% das falhas são de gravidade "Grande" ou "Catastrófica" (9 Grandes e 2 Catastróficas). Isso indica que, apesar de funcional, o protótipo possui bloqueios severos que podem impedir a conclusão de tarefas essenciais ou comprometer a segurança da usuária, exigindo correção prioritária antes de qualquer teste com usuários finais.
              </p>
              <p>
                Em suma, enquanto a proposta de valor do app é clara, a execução da interface ainda impõe uma carga cognitiva alta ao usuário, exigindo memorização e oferecendo pouco controle, o que viola princípios fundamentais de uma boa experiência de uso.
              </p>
            </div>

            <div className="heuristic-charts">
              <img src="/avaliacao/grafico1.png" alt="Gráfico 1 - Análise Heurística" />
              <img src="/avaliacao/grafico2.png" alt="Gráfico 2 - Análise Heurística" />
              <img src="/avaliacao/grafico3.png" alt="Gráfico 3 - Análise Heurística" />
              <img src="/avaliacao/grafico4.png" alt="Gráfico 4 - Análise Heurística" />
            </div>
          </div>

          <div className="report-section">
            <p className="report-intro-text">
              Para ver mais detalhes sobre os insights, consulte o relatório completo:
            </p>
            <div className="report-button-container">
              <Button
                href="https://docs.google.com/document/d/1mo4uh-IUTdsTbCdYXTiJvqJzFjf6AfHkbYrZaQsueqA/edit?tab=t.0"
                size="large"
                variant="primary"
              >
                Relatório Avaliação Heurística
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 2: First Click Test */}
      <section className="section firstclick-section">
        <div className="container">
          <h2 className="section-title">2. First Click Test</h2>

          <div className="method-explanation">
            <p>
              O First Click Test é um método de avaliação que examina se os usuários conseguem
              localizar de forma correta e ágil o que buscam, através da análise do primeiro
              clique realizado. Pesquisas demonstram que quando o primeiro clique é acertado,
              as chances de sucesso na conclusão da tarefa aumentam de duas a três vezes.
            </p>
            <p>
              Para aplicar este método, um grupo de usuários foi apresentado a um conjunto de
              tarefas que exigiam a busca de soluções para situações específicas. Através da
              plataforma Useberry, foram desenvolvidas 5 tarefas avaliadas por 10 participantes.
            </p>
            <p>
              A dinâmica foi direta: cada participante lia um cenário e, em seguida, selecionava
              o ponto da interface onde acreditava que deveria clicar para resolver a questão.
              Os primeiros cliques foram capturados em mapas de calor (heatmaps) e, ao término
              de cada sessão, os usuários completaram um breve questionário de feedback.
            </p>
            <p>
              Os dados obtidos foram analisados em profundidade, possibilitando identificar
              inconsistências na interação com a plataforma HobbyLocal. A partir dessas
              descobertas, foram propostas otimizações para aproximar a interface do modelo
              mental dos usuários.
            </p>
          </div>

          {/* Tarefa 1 */}
          <div className="firstclick-task-item">
            <div className="firstclick-task-info">
              <h3>Tarefa 1: Descobrindo novos hobbies</h3>
              <p>
                Imagine que hoje é segunda e você quer fazer um hobbie diferente do que você
                geralmente está acostumado a fazer. Como você faria para descobrir isso usando
                o App HobbyLocal?
              </p>
              <div className="firstclick-success-rate">60% de cliques certos</div>
            </div>
            <div className="firstclick-screen">
              <img src="/avaliacao/firstclick-tela1.png" alt="Tela da tarefa 1" />
            </div>
            <div className="firstclick-heatmaps">
              <h4 className="heatmap-label">Pergunta pós tarefa</h4>
              <img src="/avaliacao/question1.png" alt="Heatmap Tarefa 1" />
            </div>
          </div>

          {/* Tarefa 2 */}
          <div className="firstclick-task-item">
            <div className="firstclick-task-info">
              <h3>Tarefa 2: Hobbies preferidos</h3>
              <p>
                Você gostaria de saber quais são seus hobbies preferidos. Como você faria para
                descobrir essa informação no aplicativo?
              </p>
              <div className="firstclick-success-rate">90% de cliques certos</div>
            </div>
            <div className="firstclick-screen">
              <img src="/avaliacao/firstclick-tela2.png" alt="Tela da tarefa 2" />
            </div>
            <div className="firstclick-heatmaps">
              <h4 className="heatmap-label">Pergunta pós tarefa</h4>
              <img src="/avaliacao/question2.png" alt="Heatmap Tarefa 2" />
            </div>
          </div>

          {/* Tarefa 3 */}
          <div className="firstclick-task-item">
            <div className="firstclick-task-info">
              <h3>Tarefa 3: Localização do hobby</h3>
              <p>
                Você encontrou um local de lazer que o interessou, mas precisa saber exatamente
                onde é e se é perto de sua casa. Onde você clicaria para ver essas informações?
              </p>
              <div className="firstclick-success-rate">100% de cliques certos</div>
            </div>
            <div className="firstclick-screen">
              <img src="/avaliacao/firstclick-tela3.png" alt="Tela da tarefa 3" />
            </div>
            <div className="firstclick-heatmaps">
              <h4 className="heatmap-label">Pergunta pós tarefa</h4>
              <img src="/avaliacao/question3.png" alt="Heatmap Tarefa 3" />
            </div>
          </div>

          {/* Tarefa 4 */}
          <div className="firstclick-task-item">
            <div className="firstclick-task-info">
              <h3>Tarefa 4: Filtrando por categoria</h3>
              <p>
                Você está querendo fazer algum esporte ou atividade física e está na aba de mapa.
                Você quer que ele mostre apenas os locais que se enquadram em uma categoria de sua
                escolha. Onde você clicaria para isso?
              </p>
              <div className="firstclick-success-rate">70% de cliques certos</div>
            </div>
            <div className="firstclick-screen">
              <img src="/avaliacao/firstclick-tela4.png" alt="Tela da tarefa 4" />
            </div>
            <div className="firstclick-heatmaps">
              <h4 className="heatmap-label">Pergunta pós tarefa</h4>
              <img src="/avaliacao/question4.png" alt="Heatmap Tarefa 4" />
            </div>
          </div>

          {/* Tarefa 5 */}
          <div className="firstclick-task-item">
            <div className="firstclick-task-info">
              <h3>Tarefa 5: Procurando comunidades</h3>
              <p>
                Você acabou de começar a se interessar por astronomia e gostaria de procurar se há
                grupos de observação de estrelas na sua região para se juntar. Onde você clicaria
                ou tocaria para procurar?
              </p>
              <div className="firstclick-success-rate">100% de cliques certos</div>
            </div>
            <div className="firstclick-screen">
              <img src="/avaliacao/firstclick-tela5.png" alt="Tela da tarefa 5" />
            </div>
            <div className="firstclick-heatmaps">
              <h4 className="heatmap-label">Pergunta pós tarefa</h4>
              <img src="/avaliacao/question5.png" alt="Heatmap Tarefa 5" />
            </div>
          </div>

          <div className="firstclick-conclusion">
            <h3 className="conclusion-title">Conclusão da Avaliação</h3>
            <div className="conclusion-text">
              <p>
                O teste First Click foi essencial para entendermos a eficácia da arquitetura de informação do aplicativo Hobby Local, fornecendo evidências quantitativas sobre o alinhamento entre o design da interface e as expectativas dos usuários em momentos críticos de navegação.
              </p>
              <p>
                O estudo demonstrou que o aplicativo possui uma base funcional sólida em fluxos de localização e acesso, onde o modelo mental do usuário é perfeitamente atendido. O Mapa e o Perfil funcionam com alta eficácia, confirmando a usabilidade dessas áreas:
              </p>
              <ul>
                <li>A localização por proximidade (Tarefa 3) é o fluxo mais forte, com 90% de acerto e 100% de confiança no botão "Mapa", confirmando o domínio da navegação geográfica.</li>
                <li>O acesso a dados pessoais (Tarefa 2) e o ponto de partida da Comunidade (Tarefa 5) também apresentaram alta facilidade (90% e 100% de acerto, respectivamente), indicando que os ícones de navegação principais são bem compreendidos.</li>
              </ul>
              <p>
                O teste, no entanto, revelou que esta solidez é minada em fluxos de maior complexidade e descoberta. Os maiores desafios estão concentrados nos processos de descoberta e filtragem, que exigem intervenção imediata, pois comprometem a usabilidade geral:
              </p>
              <ul>
                <li><strong>Hierarquia de Descoberta (Tarefa 1):</strong> Esta foi a tarefa mais problemática. A dispersão dos cliques entre rotas válidas e o alto erro de 40% em botões errados (Home/Notificações) comprovam que a interface não guia o usuário a uma rota única e clara para "encontrar novos hobbies". A alta dúvida (57% em insegurança) agrava a necessidade de clareza.</li>
                <li><strong>Ambiguidade Visual na Filtragem (Tarefa 4):</strong> O erro de 30%, especialmente o clique em "texto apenas explicativo", indica uma falha crítica na distinção visual entre elementos clicáveis e não-interativos.</li>
              </ul>
            </div>
          </div>

          <div className="report-section">
            <p className="report-intro-text">
              Para ver mais detalhes sobre os insights, consulte o relatório completo:
            </p>
            <div className="report-button-container">
              <Button
                href="https://docs.google.com/document/d/1NVtNfj5JhpWEEfK8b3KnLXytqMr8nadGUENdA80op-w/edit?usp=sharing"
                size="large"
                variant="primary"
              >
                Relatório First Click Test
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 3: Percurso Cognitivo */}
      <section className="section cognitive-section">
        <div className="container">
          <h2 className="section-title">3. Percurso Cognitivo</h2>

          <div className="method-explanation">
            <p>
              O Percurso Cognitivo é um método de avaliação por inspeção, ou seja, é feito por um
              avaliador tentando antever as possíveis consequências das decisões de design e não
              envolve diretamente o usuário. O principal objetivo deste método é avaliar a facilidade
              de aprendizado de um sistema através da exploração de sua interface guiada pelas tarefas
              do usuário.
            </p>
            <p>
              A avaliação foi feita com foco nas duas atividades mais fundamentais para a solução:
              juntar-se a um hobbie e cancelar participação em um hobbie.
            </p>
          </div>

          <div className="cognitive-questions-section">
            <h3>Perguntas-Chave da Avaliação</h3>
            <ul className="cognitive-questions">
              <li>O usuário tentará alcançar o resultado correto?</li>
              <li>O usuário consegue notar que a ação correta está disponível?</li>
              <li>O usuário consegue associar as ações disponíveis com o seu objetivo final?</li>
              <li>O usuário vai perceber que foi feito um progresso na direção do seu objetivo?</li>
            </ul>
          </div>
        </div>

        <div className="cognitive-spreadsheet-section">
          <h3 className="spreadsheet-subtitle">Planilhas de Avaliação</h3>
          <div className="cognitive-pdf-container">
            <embed
              src="/avaliacao/percurso-cognitivo.pdf"
              type="application/pdf"
              width="100%"
              height="800px"
            />
          </div>
        </div>

        <div className="container">
          <div className="cognitive-insights-section">
            <h3 className="insights-subtitle">Principais Insights</h3>
            <p className="insights-text">
              De forma geral, os percursos estão claros, porém foram encontrados problemas parecidos
              com os vistos nos outros métodos de avaliação. Devemos melhorar o feedback do sistema
              em relação aos botões CTA, para o "Juntar-se", ele poderia se tornar o botão de cancelar
              uma vez que o usuário já fez a inscrição, o que também facilitaria para o usuário desfazer
              o erro de uma inscrição feita sem querer. Já no botão de "Cancelar Inscrição", devemos
              remover imediatamente o card da aba de "Meus Hobbies" na tela de Perfil. Em ambos os
              casos pode ser adicionado um pop-up ou notificação informando sobre a ação concluída.
              Além disso, no passo de escolher um hobbie pode ser feito de mais de uma forma, tanto
              pela Home quanto pelo Mapa, portanto pode ser benéfico fornecer um tutorial opcional
              explicando as duas funcionalidades.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Evaluation;
