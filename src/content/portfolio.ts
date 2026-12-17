// Conteúdo do portefólio — edite aqui os textos de cada secção.
import colagemAsset from "@/assets/wix/fotos-de-partida-colagem.jpg.asset.json";
import joniAsset from "@/assets/wix/joni-freitas.jpg.asset.json";
import cucheCapaAsset from "@/assets/wix/cuche-capa.jpg.asset.json";
import sintesePdfAsset from "@/assets/wix/sintese-cuche.pdf.asset.json";
import teoriaDaEducacaoPaginasAsset from "@/assets/teoria-da-educacao-paginas.png.asset.json";
import cambridgeHandbookAsset from "@/assets/cambridge-handbook-acculturation.png.asset.json";
import sinteseSamBerryAsset from "@/assets/sintese-sam-berry.pdf.asset.json";
import candauArtigoAsset from "@/assets/candau-2020-artigo.png.asset.json";
import caetanoRevistaAsset from "@/assets/caetano-2024-revista.png.asset.json";
import caetanoMiraAsset from "@/assets/caetano-mira-2012.pdf.asset.json";
import sinopseParesAsset from "@/assets/sinopse-trabalho-pares.pdf.asset.json";
import colagemPos1Asset from "@/assets/colagem-posicionamento-1.jpg.asset.json";
import colagemJoniAsset from "@/assets/colagem-posicionamento-joni.jpg.asset.json";
import sinteseEstranhamentoAsset from "@/assets/reflexao-e-sintese-estrancamento.pdf.asset.json";
import caetano2026Asset from "@/assets/caetano-et-al-2026.pdf.asset.json";


export const info = {
  titulo: "Entre leituras, reflexões, ideias e diálogos",
  subtitulo: "Um percurso de aprendizagem",
  estudante: "Joni Freitas",
  curso: "Mestrado em Educação e Formação",
  especializacao: "Desenvolvimento Social e Cultural",
  licenciatura: "Biorrecursos",
  instituicao: "Instituto de Educação da Universidade de Lisboa",
  unidadeCurricular: "Educação Intercultural e Mediação",
  docente: "Prof.ª Ana Paula Caetano",
  anoLetivo: "2026/27",
  local: "Lisboa",
  data: "novembro de 2026",
};

export const boasVindas = {
  titulo: "Bem-vindes ao meu portefólio!",
  texto: [
    "Este espaço foi construído no âmbito da unidade curricular de Educação Intercultural e Mediação, lecionada pela professora Ana Paula Caetano, inserida no Mestrado em Educação e Formação, com especialização em Desenvolvimento Social e Cultural, no Instituto de Educação da Universidade de Lisboa, no ano letivo 2026/27.",
    "Aqui apresento de forma detalhada e reflexiva todo o trabalho desenvolvido na UC, que inclui elementos das leituras reflexivas de textos trabalhados em aula, apresentações do trabalho a pares a realizar no início da UC, reflexão sobre trabalho de grupo de apresentação de investigação, realizado em aula, e uma reflexão global, nomeadamente sobre os processos educativos e aprendizagens.",
  ],
};

export const quemSouEu = {
  foto: joniAsset.url,
  nome: "Joni Freitas",
  bio: [
    "Sou uma pessoa não binária trans masc e queer, de 24 anos. Sou licenciado em Biorrecursos e encontro-me atualmente a frequentar o Mestrado em Educação e Formação.",
    "Apesar de ter iniciado o meu caminho académico em engenharia, acabei por redescobrir a minha vocação na educação. Percebi que tenho um grande gosto por partilhar conhecimento, despertar a curiosidade e contribuir para as aprendizagens dos outros.",
    "Fora do contexto académico e profissional, sou uma pessoa com interesses bastante diversos. Admiro particularmente a cultura drag e ballroom, espaços de expressão artística, criatividade, identidade e resistência. Também gosto de puzzles, matemática e xadrez, que alimentam o meu lado mais estratégico e desafiam o meu raciocínio. Sou apaixonado pela natureza e pelos animais.",
    "Gosto de questionar o mundo e desafiar as normas e expectativas sociais. Acredito que somos todos iguais em valor, mas únicos naquilo que somos.",
  ],
  citacao: {
    texto: "We are all born naked and the rest is drag.",
    autor: "RuPaul",
  },
};

export const fotosPartida = {
  src: colagemAsset.url,
  legenda: "Colagem de fotografias de partida: memórias, lugares, pessoas e causas que trago comigo.",
};

export type SectionPath =
  | "/leituras"
  | "/trabalho-pares"
  | "/trabalho-pesquisa"
  | "/trabalho-grupo"
  | "/outras-atividades"
  | "/reflexao";

export const sections: {
  to: SectionPath;
  numero: string;
  titulo: string;
  resumo: string;
}[] = [
  {
    to: "/leituras",
    numero: "01",
    titulo: "Leituras das Aulas",
    resumo: "Sínteses e comentários críticos aos textos trabalhados em cada sessão.",
  },
  {
    to: "/trabalho-pares",
    numero: "02",
    titulo: "Trabalho a Pares",
    resumo: "Experiências de estranhamento cultural narradas a dois, com fotografia falada e vídeo.",
  },
  {
    to: "/trabalho-pesquisa",
    numero: "03",
    titulo: "Trabalho de Pesquisa",
    resumo: "Projeto Colibri: investigação participativa sobre interculturalidade e inclusão no IE-ULisboa.",
  },
  {
    to: "/trabalho-grupo",
    numero: "04",
    titulo: "Trabalho de Grupo",
    resumo: "Estudo de caso sobre comunicação não-verbal e integração de imigrantes numa perspetiva de multiculturalidade.",
  },
  {
    to: "/outras-atividades",
    numero: "05",
    titulo: "Outras Atividades",
    resumo: "Outras atividades desenvolvidas ao longo da unidade curricular.",
  },
  {
    to: "/reflexao",
    numero: "06",
    titulo: "Reflexão",
    resumo: "Balanço pessoal do percurso, aprendizagens e desafios futuros.",
  },
];

export const referenciasUC = [
  "Cuche, D. (2002). A noção de cultura nas ciências sociais (2.ª ed.). EDUSC.",
  "Abdallah-Pretceille, M. (2001). La educación intercultural. Idea Books.",
  "Banks, J. A. (2016). Cultural diversity and education: Foundations, curriculum, and teaching (6.ª ed.). Routledge.",
  "Candau, V. M. (2008). Direitos humanos, educação e interculturalidade: As tensões entre igualdade e diferença. Revista Brasileira de Educação, 13(37), 45–56.",
  "Cardoso, C. (1996). Educação multicultural: Percursos para práticas reflexivas. Texto Editora.",
  "Freire, P. (1970/2018). Pedagogia do oprimido. Paz e Terra.",
  "Ouellet, F. (1991). L'éducation interculturelle: Essai sur le contenu de la formation des maîtres. L'Harmattan.",
  "Peres, A. N. (2000). Educação intercultural: Utopia ou realidade? Profedições.",
  "Perotti, A. (1997). Apologia do intercultural. Secretariado Coordenador dos Programas de Educação Multicultural.",
];

export type ReflexaoBloco =
  | { tipo: "p"; texto: string }
  | { tipo: "citacao"; texto: string; autor: string };

export type Leitura = {
  sessao: string;
  data?: string;
  autor: string;
  titulo: string;
  editora?: string;
  capa?: string;
  pdf?: string;
  pdfEtiqueta?: string;
  ideiasTitulo?: string;
  ideias: string[];
  imagem?: string;
  imagemLegenda?: string;
  reflexao?: { titulo: string; blocos: ReflexaoBloco[] };
  comentario?: string;
};

export const leituras: Leitura[] = [
  {
    sessao: "Leitura 1",
    autor: "Cuche, Denys",
    titulo: "A noção de cultura nas ciências sociais",
    editora: "Capítulo 3",
    capa: cucheCapaAsset.url,
    pdf: sintesePdfAsset.url,
    ideiasTitulo: "ALGUMAS PERGUNTAS QUE O CAPÍTULO LEVANTA:",
    ideias: [
      "Se todo o ser humano é um ser cultural, como recebe a cultura do seu grupo e até que ponto o seu comportamento é por ela determinado?",
      "Um mesmo indivíduo pode mudar de cultura ou participar simultaneamente de várias culturas?",
      "Como se dá o encontro das culturas?",
      "As culturas dos grupos socialmente dominados estão destinadas a desaparecer ou a imitar as culturas dos grupos dominantes?",
    ],
    reflexao: {
      titulo: "Reflexão",
      blocos: [
        {
          tipo: "p",
          texto:
            "A palavra cultura tem origem no latim culturae e deriva do verbo colere, que significa «ação de tratar» e «cultivar», tendo posteriormente adquirido um sentido mais figurado, referindo-se ao «cultivo» da mente, do conhecimento e das capacidades humanas.",
        },
        {
          tipo: "p",
          texto:
            "A cultura está diretamente relacionada a mais do que uma área (educação, psicologia, sociologia, antropologia, etc.). As ciências sociais têm tido um papel central na definição deste termo e na formulação de teorias à volta dele.",
        },
        {
          tipo: "p",
          texto:
            "Afirmar que a cultura teve origem nos EUA é bastante redutor. Sendo a cultura associada à diversidade de grupos, hábitos, crenças e simbologia diferentes, a origem da cultura remonta a muitos anos atrás, muito antes do séc. XIX, quando a antropologia americana começou o estudo deste conceito — ainda por cima quando algumas nações europeias já tentavam pintar um retrato da cultura muito antes.",
        },
        {
          tipo: "p",
          texto:
            "No século XVIII, segundo Cuche, a «cultura» era sempre citada no singular, refletindo o universalismo e o humanismo do pensamento filosófico europeu: a cultura é própria do Homem. Falar em cultura no singular é limitante, especialmente perante tamanha diversidade de grupos de indivíduos.",
        },
        {
          tipo: "citacao",
          texto: "Por natureza, todos os homens são iguais. São os seus hábitos que os separam.",
          autor: "Confúcio",
        },
        {
          tipo: "p",
          texto:
            "É possível conciliar os dois conceitos se ligarmos o universalismo à biologia. Todo o ser humano tem um antepassado comum, o que nos deixa ao mesmo nível: não existem culturas superiores a outras. Esta visão anti-racista é compatível com o relativismo cultural de Franz Boas, apesar de este defender um pensamento particularista, segundo o qual cada cultura tem os seus elementos. Apresenta um pensamento muito à frente do seu tempo, tendo em conta que foi contemporâneo de uma época de bastantes conflitos de origem racial na Europa e no mundo.",
        },
        {
          tipo: "p",
          texto:
            "Imaginemos uma família brasileira que imigrou para Portugal e mantém o hábito de celebrar o Carnaval. Segundo o particularismo, o Carnaval é uma prática cultural brasileira, ligada à história e às tradições daquela sociedade. Já a interpretação universalista reconhece que a celebração está relacionada com necessidades humanas comuns, como reunir a comunidade e festejar. Estas duas vertentes são conciliáveis e ainda permitem debater a adaptação a diferentes culturas e o difusionismo.",
        },
        {
          tipo: "p",
          texto:
            "O difusionismo acaba por implicar que culturas geograficamente mais próximas são mais semelhantes por terem um contacto direto, porém o exemplo do Carnaval, que é celebrado em Portugal e no Brasil, apresenta um contra-argumento. Estes países apresentam muitas semelhanças culturais, ainda que separados por um oceano.",
        },
        {
          tipo: "p",
          texto:
            "No artigo de leitura facultativa, a cultura é apresentada como metáfora de água e ar. A cultura é como a água para um peixe ou como o ar que respiramos: está sempre à nossa volta, não nos damos conta da sua presença, mas ela influencia a nossa forma de agir, comunicar e pensar. Só quando estabelecemos contacto com pessoas com referências culturais diferentes ou mudamos de ambiente é que percebemos melhor a cultura que nos rodeia.",
        },
        {
          tipo: "p",
          texto:
            "Os empréstimos culturais ultrapassam fronteiras, até porque as próprias culturas o fazem. Dentro de fronteiras e dentro de cada indivíduo existem inúmeras culturas. Porque é que as culturas adotam elementos de outras culturas? Os empréstimos culturais enriquecem ou ameaçam a identidade cultural de uma sociedade? Porquê? Qual é a diferença entre empréstimo cultural e apropriação cultural? Quando uma prática cultural é adotada por outra sociedade, mantém o mesmo significado? Se todas as culturas estão constantemente a mudar através do contacto com outras culturas, até que ponto podemos falar em identidade cultural?",
        },
        {
          tipo: "p",
          texto:
            "Boas oferece uma resposta: um elemento emprestado não é simplesmente copiado — pode ser transformado, adaptado e recriado pela cultura que o recebe, distinguindo-se da apropriação por haver respeito mútuo como base desta troca. A meu ver, cada indivíduo é uma área cultural. Todos temos um core, um centro culturalmente estático onde definimos os nossos valores, identidade e cultura, mas somos sujeitos a mudanças à nossa volta que enriquecem a nossa perspetiva do que nos rodeia.",
        },
        {
          tipo: "p",
          texto:
            "Todavia, estar em contacto com outras culturas também não implica necessariamente absorvê-las. Quando as pessoas imigram, é muito mais comum procurarem uma comunidade com uma cultura mais parecida com a sua cultura de origem do que procederem a uma integração. Vivemos numa bolha cultural, que é um lugar de conforto. Será que somos tão mutáveis como a própria cultura? Por que oferecemos resistência à integração, ainda que subconsciente? Acredito que a resposta está presente numa espécie de egocentrismo cultural.",
        },
        {
          tipo: "p",
          texto:
            "Esta forma de egocentrismo é bastante compatível com o funcionalismo, que diz que uma cultura se desenvolve em torno de uma função, sendo mais fechada à mudança. Existem culturas associadas ao clima, como a cultura da vodka na Rússia, que se desenvolveu como resposta a uma necessidade. Uma pessoa que emigre do Brasil para a Rússia terá de mudar esse aspeto da sua cultura para responder a esta mudança externa. No entanto, a resposta a mudanças internas é uma limitação do funcionalismo e, na minha opinião, também deste egocentrismo cultural.",
        },
        {
          tipo: "p",
          texto:
            "Ruth Benedict defendia os modelos culturais, mas não me parece pertinente meter culturas em caixas, até porque acredito que um indivíduo contém uma pluralidade de culturas. Porém, reconheço que a pluralidade dessas culturas influencia a personalidade de cada indivíduo. Se a cultura traduz o contexto social de cada um, também a personalidade o faz, havendo uma interligação entre estes conceitos, sem que estes sejam exclusivamente relacionados.",
        },
        {
          tipo: "p",
          texto:
            "As teorias de Margaret Mead demonstram que as características consideradas masculinas ou femininas variam entre sociedades e não podem ser explicadas somente pela biologia, apoiando a ideia de que o contexto social influencia a personalidade, ao influenciar as normas e os valores com que crescemos. Esta perspetiva supõe que o género é uma construção social difundida segundo a cultura em que nos inserimos.",
        },
        {
          tipo: "p",
          texto:
            "Apesar dos progressos alcançados, na sociedade portuguesa continuam a existir expectativas relativamente ao comportamento, à aparência e aos papéis familiares de cada género, e quem não corresponde a esses padrões pode ser alvo de discriminação, exclusão ou violência. Muitas vezes, em relação aos homens europeus, ouvimos a expressão «gay or european» pelo facto de os homens europeus serem culturalmente mais femininos e de essa feminilidade estar associada à homossexualidade.",
        },
        {
          tipo: "p",
          texto:
            "Considero particularmente relevante esta distinção entre cultura e natureza. A existência de normas sociais sobre género não significa que todas as pessoas se identifiquem com elas: a cultura impõe rótulos invisíveis às pessoas por meio de expectativas. Esta pode influenciar a maneira como percecionamos a nossa identidade, mas não deve funcionar como uma autoridade que decide quem somos. O reconhecimento de que existem diferentes formas de viver e de expressões de género reforça a importância de uma sociedade em que cada pessoa pode construir a sua identidade sem ter de justificar a sua existência.",
        },
        {
          tipo: "p",
          texto:
            "A socialização é definida como um processo que permite a transmissão de normas e valores que tendemos a interiorizar desde a infância. A ideia de que uma pessoa bem socializada é aquela que se adapta às normas dominantes traduz-se numa confusão entre os conceitos de integração social e conformidade, e pode servir para legitimar a marginalização de quem vive de maneira diferente. Uma pessoa não deve ser considerada menos válida por rejeitar expectativas e questionar tradições.",
        },
        {
          tipo: "p",
          texto:
            "É durante a infância, na escola, que os indivíduos têm o seu primeiro choque cultural, pelo facto de entrarem em contacto com uma realidade mais ampla e diversa. A socialização e a educação nesta fase primordial da vida influenciam e solidificam uma grande parte dos valores de cada pessoa. Porém, identifico-me com a ideia de que a socialização não termina na infância e de que as pessoas podem rever os seus valores quando entram em contacto com novas realidades. Crescer implica também desenvolver pensamento crítico e questionar aquilo que nos foi transmitido.",
        },
        {
          tipo: "p",
          texto:
            "No que toca à influência da cultura nos sistemas de valores de cada um, enquanto pessoa ateia considero legítimo que cada indivíduo acredite numa religião, em várias ou nenhuma, mas não considero legítimo que a religião seja imposta a quem não a partilha, muito menos que sirva de justificação para limitar os direitos de outras pessoas. As convicções religiosas devem poder coexistir com perspetivas agnósticas, sem que tenham o direito de controlar a vida privada da população. As normas que uma sociedade considera tradicionais podem parecer naturais a quem cresceu com elas, mas isso não significa que sejam moralmente justas. Na minha perspetiva, os costumes podem e devem ser questionados, sobretudo quando contribuem para perpetuar desigualdades, restringir direitos ou silenciar minorias.",
        },
        {
          tipo: "p",
          texto:
            "A minha perspetiva política leva-me a considerar que a liberdade individual não pode ser analisada isoladamente das condições sociais e económicas. Embora cada pessoa deva ter o direito à liberdade, esse direito é condicionado quando existem desigualdades que impedem o acesso à educação, à habitação e à saúde. E essas desigualdades também podem ser impostas por determinadas culturas, nomeadamente em países menos desenvolvidos. Portanto, até que ponto a cultura não pode representar uma limitação em certos casos?",
        },
        {
          tipo: "p",
          texto:
            "Os indivíduos não são apenas receptores passivos da cultura, interpretando os valores que recebem e adaptando-os às suas experiências. Isto demonstra que a mudança cultural não depende apenas das maiorias: resulta, também, das experiências individuais, da ação coletiva de quem questiona as normas existentes e da resistência de grupos discriminados. Os movimentos feministas e LGBT+ são exemplos de ações que, dentro de algumas culturas, permitiram combater a ideia de que determinados modelos familiares, identidades ou orientações sexuais são os únicos legítimos.",
        },
        {
          tipo: "p",
          texto:
            "Para além disto, nenhuma cultura é completamente homogénea, e reduzir uma sociedade a uma única identidade cultural seria ignorar a sua diversidade, pois as pessoas que pertencem à mesma sociedade não partilham necessariamente os mesmos valores e experiências. É precisamente aqui que considero relevante a abordagem interacionista apresentada no capítulo. Se a cultura é produzida e transformada através das interações individuais ou coletivas, então não deve ser entendida como fixa e superior às pessoas que a constituem. As culturas mudam porque as pessoas estabelecem novas relações e têm experiências diferentes, questionando o que antes parecia evidente. Também por isso o conceito de subcultura deve ser questionado: chamar «subcultura» a um grupo minoritário pode sugerir, mesmo que involuntariamente, um carácter inferior face a uma suposta cultura dominante.",
        },
      ],
    },
  },
  {
    sessao: "Leitura 2",
    autor: "Sam, D. L., & Berry, J. W. (2006)",
    titulo: "The Cambridge handbook of acculturation psychology",
    editora: "Capítulos 2 e 3, pp. 11–42 · Cambridge University Press",
    capa: cambridgeHandbookAsset.url,
    pdf: sinteseSamBerryAsset.url,
    ideias: [],
    reflexao: {
      titulo: "Reflexão",
      blocos: [
        {
          tipo: "p",
          texto:
            "A forma como os autores apresentam a integração, através de quatro estratégias de aculturação, pode transmite a ideia de que os indivíduos têm liberdade para escolher como pretendem relacionar-se com a sociedade de acolhimento. No entanto, esta escolha nem sempre depende da sua vontade, uma vez que existem fatores externos que podem dificultar esse processo, como o racismo, a discriminação, as desigualdades económicas e as próprias políticas migratórias. É também importante considerar que nem todas as sociedades acolhem a diversidade cultural da mesma forma. Por exemplo, o Canadá apresenta uma política de multiculturalismo que procura valorizar as diferentes culturas, enquanto o Japão tem uma sociedade tradicionalmente mais homogénea, onde a adaptação aos costumes e normas culturais dominantes tende a ser mais valorizada.",
        },
        {
          tipo: "p",
          texto:
            "A distinção entre adaptação psicológica e sociocultural, na minha perspetiva, é algo muito relevante. A primeira relaciona-se com o bem-estar psicológico e emocional do indivíduo, enquanto a segunda diz respeito à sua participação num determinado contexto social e cultural. Por exemplo, uma pessoa imigrante pode sentir-se emocionalmente bem, segura e satisfeita com a sua vida no país de acolhimento mas continuar a enfrentar dificuldades em comunicar, encontrar emprego ou participar nas atividades da comunidade. Do mesmo modo que uma pessoa pode conseguir integrar-se nas atividades sociais, aprender a língua e estabelecer relações com outras pessoas, mas continuar a sentir solidão, ansiedade ou dificuldades emocionais. Esta distinção permite compreender que um indivíduo pode conseguir adaptar-se a exigências práticas sem necessariamente se sentir emocionalmente integrado.",
        },
        {
          tipo: "p",
          texto:
            "Os grupos dominantes dispõem, na maioria dos casos, de maior poder para determinar quais os comportamentos, valores e práticas considerados socialmente aceitáveis. Deste modo, importa questionar até que ponto existe uma verdadeira influência recíproca quando uma das culturas possui maior legitimidade e poder social do que a outra.",
        },
        {
          tipo: "p",
          texto:
            "Esta questão é particularmente importante no contexto educativo. A escola constitui um espaço de contacto intercultural, mas também pode reproduzir desigualdades quando considera a cultura dominante como referência universal e desvaloriza os conhecimentos de outros contextos culturais.",
        },
      ],
    },
  },
  {
    sessao: "Leitura 3",
    autor: "Santos Rego, M. A. (coord.); Lorenzo Moledo, M. del M.; Etxeberría Balerdi, F.; Mínguez Vallejos, R.; Jordán Sierra, J. A.; Ruiz Román, C.",
    titulo: "Contribuição do discurso intercultural para uma nova teoria da educação",
    editora: "In Boavida, J. & García del Dujo, Á. (coord.), Teoria da Educação: Contributos Ibéricos, Imprensa da Universidade de Coimbra, 2007, pp. 447–470",
    ideiasTitulo: "IDEIAS-CHAVE DO CAPÍTULO:",
    ideias: [
      "O texto aborda a importância da educação intercultural, defendendo que a educação deve reconhecer e valorizar as diferenças culturais.",
      "Numa sociedade multicultural e de crescente diversidade, esta não deve ser vista como um problema, mas como uma oportunidade de aprendizagem e enriquecimento. Para que tal seja possível, é necessário ultrapassar preconceitos, estereótipos e discriminação e promover a inclusão e o respeito, fator para atingir a igualdade de oportunidades.",
      "A educação intercultural não consiste em conhecer outras culturas; muito para além disso, é importante a comunicação e a interação entre pessoas culturalmente distintas. Esta convivência permite partilhar experiências e compreender diferentes perspetivas, o que permite reconhecer semelhanças, sem desvalorizar as diferenças.",
      "O papel dos professores e das instituições educativas é imprescindível na construção de ambientes inclusivos, o que torna importante a formação dos profissionais e a aprendizagem cooperativa.",
      "A participação das famílias e a colaboração entre a escola e a comunidade também se torna fundamental na inclusão.",
      "Os autores defendem que a competência intercultural envolve três dimensões principais: conhecimentos, para compreender diferentes culturas; capacidades, para comunicar e interagir com pessoas diferentes; e atitudes, como o respeito, a abertura, a empatia e a flexibilidade.",
    ],
    reflexao: {
      titulo: "Reflexão",
      blocos: [
        {
          tipo: "p",
          texto:
            "Apesar de ter sido escrito há cerca de 20 anos, este texto apresenta ideias bastante relevantes, revelando um pensamento à frente do seu tempo no que diz respeito aos conceitos de interculturalidade, inclusão, diversidade, uniformidade e educação de necessidades especiais. No entanto, um dos aspetos em que falha é ao assumir que a igualdade no acesso à educação é uma questão já resolvida.",
        },
        {
          tipo: "p",
          texto:
            "Em Portugal, foi apenas após o 25 de Abril de 1974 que a educação deixou de ser um privilégio de alguns e passou a ser um direito de todos. Contudo, o reconhecimento deste direito não significa que toda a população tenha as mesmas oportunidades ou a mesma facilidade no acesso à educação.",
        },
        {
          tipo: "p",
          texto:
            "Ainda hoje, existem barreiras que dificultam o acesso e a inclusão de determinadas minorias e culturas no meio escolar. As escolas portuguesas continuam a revelar fragilidades no que toca à integração e inclusão, nem sempre dispondo das condições necessárias para garantir que todos os alunos possam aprender, participar ativamente e permanecer no sistema educativo. Estas dificuldades não se limitam à escola, estendendo-se também a outros contextos educativos.",
        },
        {
          tipo: "p",
          texto:
            "Há algumas décadas, a escola era um espaço marcado pela segregação e pela homogeneidade, no qual a diversidade cultural tinha pouca expressão. Ao contrário do que acontece atualmente, o contacto com diferentes culturas não fazia parte da experiência quotidiana das crianças em contexto escolar. Hoje, a escola constitui frequentemente um dos primeiros espaços de contacto com a diferença e de confronto com outras culturas.",
        },
        {
          tipo: "p",
          texto:
            "A crescente diversidade do meio escolar poderia representar uma oportunidade de enriquecimento cultural e de aprendizagem. No entanto, apesar de a escola já não ser tão homogénea, a educação continua a estabelecer-se por meio de modelos uniformizados, que nem sempre respondem às necessidades e características individuais dos alunos. A educação não deveria ser neutra perante estas diferenças; pelo contrário, deveria existir uma maior consciência das suas implicações e da forma como influenciam as experiências e oportunidades de cada aluno.",
        },
        {
          tipo: "p",
          texto:
            "Neste contexto, a pedagogia do cuscuz merece uma reflexão crítica, uma vez que tende a abordar a diversidade cultural com base em estereótipos e culturalismos, contribuindo para a categorização dos indivíduos e para o preconceito. A desconstrução destas ideias exige diálogo, comunicação e reflexão crítica. A comunicação é, por isso, essencial para promover a compreensão mútua e valorizar as diferenças, não com o objetivo de as eliminar, mas de as reconhecer como parte da diversidade.",
        },
        {
          tipo: "p",
          texto:
            "É importante, ainda, distinguir os conceitos de inclusão e integração, frequentemente utilizados como sinónimos, apesar de terem implicações diferentes. Uma escola é inclusiva ao criar oportunidades e variadas respostas para todos os alunos e integradora quando permite aos indivíduos adaptarem-se a este contexto.",
        },
        {
          tipo: "p",
          texto:
            "Deste modo, importa reconhecer que estar incluído numa sala de aula não significa, necessariamente, estar integrado na comunidade escolar ou na sociedade. A verdadeira inclusão exige mais do que a presença física dos alunos: implica garantir a sua participação efetiva, o reconhecimento das suas diferenças e a igualdade de oportunidades, tanto no contexto educativo como na sociedade em geral.",
        },
      ],
    },
    imagem: teoriaDaEducacaoPaginasAsset.url,
    imagemLegenda: "\n",
  },
  {
    sessao: "Leitura 4",
    autor: "Candau, Vera Maria",
    titulo: "Diferenças, educação intercultural e decolonialidade: temas insurgentes",
    editora:
      "Revista Espaço do Currículo, v. 13, n. Especial, pp. 678–686, 2020 · http://periodicos.ufpb.br/ojs2/index.php",
    ideias: [
      "A autora defende uma educação democrática, justa e plural, que reconheça a diversidade cultural e combata o racismo, os preconceitos e as desigualdades sociais.",
      "A decolonialidade questiona as estruturas coloniais que continuam a privilegiar determinados grupos e conhecimentos, especialmente os de origem europeia.",
      "A interculturalidade crítica busca construir sociedades democráticas articulando igualdade e reconhecimento das diferenças culturais. Não se limita a apresentar diferentes culturas: procura combater as desigualdades e transformar as relações de poder.",
      "Interseccionalidade analisa como diferentes formas de opressão se cruzam, como o racismo, o sexismo e as desigualdades económicas.",
      "Empoderamento é o processo pelo qual pessoas e grupos marginalizados desenvolvem consciência crítica, autonomia e capacidade para transformar a sociedade. Possui dimensões epistemológica, subjetiva, política e económica.",
      "A Branquitude refere-se aos privilégios sociais e históricos associados à condição de pessoa branca. A autora defende que a escola deve questionar esses privilégios e combater o racismo estrutural.",
      "A ecologia de saberes defende o diálogo entre o conhecimento científico e outros saberes, valorizando conhecimentos de diferentes culturas sem rejeitar a ciência.",
      "O pensamento abissal é uma forma de pensar e organizar o mundo através de uma linha invisível que separa aqueles que são reconhecidos como sujeitos de direitos e de conhecimento daqueles que são excluídos e considerados inexistentes.",
      "A autora defende que é necessário transformar a escola, questionando os currículos eurocêntricos e a homogeneização do ensino. Também é fundamental valorizar as práticas dos professores e dar voz aos grupos historicamente marginalizados.",
    ],
    ideiasTitulo: "IDEIAS-CHAVE DO ARTIGO:",
    imagem: candauArtigoAsset.url,
    reflexao: {
      titulo: "Reflexão",
      blocos: [
        { tipo: "p", texto: "A interculturalidade crítica é um conceito que me leva a refletir sobre a forma como nos relacionamos com outras culturas e sobre as desigualdades que continuam presentes na sociedade. Para mim, não basta reconhecer e respeitar a diversidade cultural; é também necessário questionar as relações de poder que fazem com que algumas culturas e conhecimentos sejam valorizados em detrimento de outros. Acredito, por isso, que a interculturalidade deve ser necessariamente crítica, porque a educação não é neutra e pode tanto perpetuar desigualdades como contribuir para as combater." },
        { tipo: "p", texto: "O contacto com conceitos como a decolonialidade, a branquitude e a interseccionalidade tem-me levado a olhar de forma mais crítica para mim próprio e para o lugar que ocupo na sociedade. Enquanto cidadão branco europeu, reconheço que tenho determinados privilégios que nem sempre são evidentes no meu quotidiano. Esta tomada de consciência faz-me questionar até que ponto a minha visão do mundo é influenciada pela educação que recebi e pelas perspetivas que aprendi a considerar como naturais. Ao mesmo tempo, a interseccionalidade ajuda-me a compreender que a minha identidade é complexa e que, embora beneficie de certos privilégios, também posso sentir-me numa posição de minoria em determinados contextos." },
        { tipo: "p", texto: "Uma das questões que mais me faz pensar é o caráter colonial que ainda pode estar presente na educação europeia. Recordo-me de uma colega brasileira que, durante as aulas de História, viveu uma experiência de profundo estranhamento colonial. O seu relato fez-me pensar na forma como aquilo que aprendemos na escola pode transmitir uma visão eurocêntrica da História, deixando de fora outras experiências e perspetivas. Fez-me também questionar algo que, provavelmente, durante muito tempo tomei como garantido: quem decide quais as histórias que merecem ser contadas e quais os conhecimentos que devem ser valorizados?" },
        { tipo: "p", texto: "Também tenho vindo a compreender o empoderamento como um processo que não acontece apenas a nível individual, mas que se constrói coletivamente. Na minha perspetiva, a interculturalidade crítica pode criar espaço para que pessoas e grupos historicamente marginalizados reconheçam o valor das suas experiências, dos seus conhecimentos e das suas identidades. Esta ideia faz-me pensar na importância de escutar outras vozes, reconhecer experiências diferentes das minhas e perceber que a transformação social depende também da capacidade de agir em conjunto." },
        { tipo: "p", texto: "Por fim, o conceito de pensamento abissal leva-me a questionar as divisões que estabelecem quais os saberes considerados legítimos e quais são silenciados ou desvalorizados. Penso, em particular, nos saberes ancestrais, que tantas vezes são excluídos ou colocados numa posição inferior face ao conhecimento ocidental. Para mim, promover a justiça cognitiva implica reconhecer que não existe apenas uma forma de conhecer e interpretar o mundo e que podemos aprender muito com conhecimentos que historicamente foram marginalizados." },
        { tipo: "p", texto: "Esta reflexão tem-me ajudado a perceber que a interculturalidade crítica não consiste apenas em aceitar a diferença, mas também em questionar as minhas próprias certezas, reconhecer os privilégios de que beneficio e estar disponível para aprender com outras perspetivas. Mais do que um conceito teórico, vejo-a como um processo contínuo de reflexão pessoal e de transformação coletiva, que me desafia a assumir uma postura mais consciente e crítica perante a educação e a sociedade." },
      ],
    },
  },
];

export const trabalhoPares = {
  titulo:
    "Experiências de estranhamento cultural – narrativas em diálogo com recursos audiovisuais (fotografia falada e vídeo)",
  elementos: ["Joni Freitas", "Patrícia Almeida "],
  data: "Setembro/Outubro de 2026",
  objetivo: "\n",
  objetivoFicha:
    "Com este trabalho pretende-se desenvolver a capacidade de observação e de análise e interpretação de contextos e situações onde as problemáticas da diversidade, multiculturalidade e mediação sejam relevantes e cujas experiências associadas causam estranhamento.",
  referenciaImagem: caetanoRevistaAsset.url,
  referencia:
    "Caetano, A. P., Dwyer, S., & Santos, C. (2024). Processos dialógicos na produção de narrativas interculturais e intergeracionais, no ensino superior. Revista Ciências Humanas. Dossiê Educação, Humanização e Inclusão, 25(1), 27–53.",
  sintesePdf: sinteseEstranhamentoAsset.url,
  sinopsePdf: sinopseParesAsset.url,
  desenvolvimento: [
    "Para este trabalho, os elementos do grupo escolheram uma foto representativa de uma experiência pessoal de estranhamento cultural. Após selecionarem uma fotografia que simbolize um estranhamento cultural, gravaram um vídeo no qual conversaram e discutiram sobre as experiências, de modo a aprofundar a sua reflexão sobre esta.",
  ],
  videoId: "3ZiCTassBfk",
  comparacaoIntro:
    "Depois da análise e reflexão de cada situação, foram identificadas convergências, divergências, questões e temas emergentes.",
  comparacao: {
    colunas: ["Aspeto de comparação", "Experiência do Joni: “Dia do Cabelo Maluco”", "Experiência da Patrícia: português do Brasil no texto académico"],
    linhas: [
      ["Situação apresentada", "O Joni observou duas meninas, numa sala de estudo, com o cabelo decorado com fitas e tubos coloridos para participarem no “Dia do Cabelo Maluco”, originalmente difundido a partir dos Estados Unidos e depois popularizada também noutros contextos, como o Brasil.", "A Patrícia sentiu estranhamento ao encontrar expressões e trechos em português do Brasil num texto académico."],
      ["Dimensão principal", "Cultural, geracional e escolar.", "Linguística, cultural e académica."],
      ["Identidade cultural", "Pode ser interpretada como assimilação se a adoção de práticas externas substituir práticas locais ou for reproduzida de forma acrítica. No entanto, também pode ser vista como aculturação, caso seja adaptada ao contexto português sem implicar a perda da cultura de origem. Neste caso, parece tratar-se sobretudo de uma absorção unilateral de uma tradição divulgada internacionalmente.", "Pode haver assimilação se uma variante do português for considerada mais legítima e a outra for pressionada a adaptar-se ou a desaparecer. Contudo, a situação também pode ser entendida como aculturação, pois há contacto entre diferentes referências linguísticas e culturais sem abandono obrigatório da identidade de origem. A presença do português do Brasil no texto revela abertura à diversidade linguística, mas também questiona se essa diversidade é realmente reconhecida ou apenas tolerada."],
      ["Relações de poder", "A experiência permite questionar como determinadas culturas com maior influência mediática conseguem difundir práticas que são depois adotadas por outros países. No caso português, o Brasil pode assumir um papel culturalmente influente devido à sua dimensão populacional, mediática e digital.", "A experiência levanta a questão da legitimidade entre variantes do português: poderá existir uma hierarquia implícita em que uma variante é vista como mais adequada do que outra no contexto académico. O português do Brasil surge como uma variante com forte presença cultural e mediática. Isto é interessante do ponto de vista pós-colonial, pois inverte parcialmente a relação histórica entre Portugal, antigo colonizador, e Brasil, antiga colónia."],
      ["Distância cultural", "No caso do “Dia do Cabelo Maluco”, a distância cultural pode variar consoante se entenda a prática como influência norte-americana ou como tendência mediada por conteúdos digitais brasileiros. Quanto maior for a distância entre a prática original e o contexto português, maior poderá ser a necessidade de adaptação. A proximidade cultural entre o Brasil e Portugal facilita este processo.", "No caso da Patrícia, a distância cultural entre Portugal e Brasil tende a ser menor, pois ambos partilham a língua portuguesa e vários elementos históricos e culturais. Essas proximidades podem facilitar a comunicação e o contacto, embora as diferenças linguísticas continuem a produzir estranhamento."],
      ["Convergência entre as experiências", "Ambas mostram que o estranhamento nasce do confronto entre aquilo que se espera encontrar e aquilo que efetivamente se encontra.", "Ambas revelam que a cultura e a língua não são realidades fixas, mas espaços de contacto, circulação, negociação e, por vezes, tensão."],
      ["Diferença principal entre as experiências", "O estranhamento do Joni ocorre perante uma prática visível, performativa e escolar.", "O estranhamento da Patrícia ocorre perante uma prática linguística e textual no espaço académico."],
      ["Temas emergentes", "Globalização, influência digital, assimilação cultural, aculturação, substituição ou adaptação de práticas locais, diferença entre gerações.", "Variação linguística, legitimidade académica, relações de poder entre variantes do português, diversidade cultural e resistência à diferença."],
    ] as [string, string, string][],
  },
  aprendizagens: [
    "Apercebemo-nos que ambas as experiências resultaram duma expectativa pré-formulada, do confronto entre aquilo que conhecíamos e que esperávamos encontrar e aquilo que efetivamente encontrámos, e que esta sensação é pessoal.",
    "No final, surgiram ainda questões: Quem define o que é legítimo e que práticas ou variantes são valorizadas?, Preconceito ou não? Quais os limites? De que forma é que o estranhamento é visto por gerações diferentes?",
  ],
};

export type FasePesquisa = {
  numero: string;
  titulo: string;
  texto: string;
  itens: string[];
};

export const trabalhoPesquisa = {
  tema: "Interculturalidade e Inclusão no Instituto de Educação, ULisboa",
  subtemas: "Definidos pelos grupos/pares.",
  titulo: "Projeto Colibri",
  grupo: "Joni Freitas & Patrícia Almeida",
  objetivos: [
    "Contribuir para a compreensão e desenvolvimento da interculturalidade e inclusão no IE-ULisboa.",
    "Refletir sobre os processos participativos de investigação realizados e aprendizagens daí decorrentes, do ponto de vista da interculturalidade e inclusão educativa.",
  ],
  metodologia:
    "Investigação participativa, em pequenos grupos/pares (2/3 estudantes), com recurso a entrevistas e elicitação através de fotografias, e com a produção de storytelling como forma de apresentação de resultados.",
  subtema:
    "Sentimento de pertença no Instituto de Educação e Faculdade de Psicologia. Como a faculdade acolhe os alunos no seio da comunidade escolar.",
  fases: [
    {
      numero: "1.ª fase",
      titulo: "Apresentação sobre o Instituto de Educação",
      texto:
        "Construir uma apresentação — na forma de narrativa escrita ou visual, texto reflexivo conceptual, ou outro — focada no Instituto de Educação e que represente:",
      itens: [
        "indicadores de interculturalidade e inclusão;",
        "indicadores de barreiras, dificuldades e tensões de interculturalidade e inclusão;",
        "saberes presentes e ausentes a nível curricular e extracurricular;",
        "propostas para desenvolver a interculturalidade e a inclusão.",
      ],
    },
    {
      numero: "2.ª fase",
      titulo: "Definição do subtema",
      texto: "Cada grupo define o seu subtema.",
      itens: [],
    },
    {
      numero: "3.ª fase",
      titulo: "Guião e entrevistas",
      texto: "Elaborar um guião e entrevistar duas pessoas.",
      itens: [],
    },
    {
      numero: "4.ª fase",
      titulo: "Storytelling",
      texto: "Criar um storytelling com base nas entrevistas.",
      itens: [],
    },
  ] as FasePesquisa[],
  guiao: {
    titulo: "Guião de entrevista",
    perguntas: [
      "Qual a sua perceção no que respeita a questões de interculturalidade e inclusão no IE-ULisboa?",
      "Pode relatar experiências positivas vividas por si, ou observadas, que associa a essa interculturalidade e inclusão?",
      "Que problemas, barreiras, dificuldades, tensões relativas à interculturalidade e inclusão identifica no IE-ULisboa?",
      "Pode relatar experiências vividas por si, ou observadas, que associa a essas barreiras?",
      "Como analisa a presença/ausência de diversidade de saberes mobilizados a nível curricular e extracurricular — aulas e extra-aulas — tendo em conta a sua origem cultural?",
      "O que pensa que poderia ser realizado para maior desenvolvimento da interculturalidade e inclusão?",
    ],
    subtema: "Subtema: pertença no Instituto",
    exemplos: [
      "Houve alguma iniciativa de acolhimento (como mentorias, sessões de boas-vindas ou atividades de grupo) que tenha feito diferença para si?",
      "Sente que sabia a quem recorrer quando tinha dúvidas práticas ou académicas nos primeiros dias?",
      "Que momento ou gesto o/a fez sentir mais (ou menos) bem-vindo/a?",
      "O que sentiu que faltou nesse período inicial para se sentir parte da comunidade IE-ULisboa?",
    ],
  },
};

export const trabalhoGrupo = {
  titulo:
    "Contributos da comunicação não-verbal na integração social, cultural e educativa de imigrantes numa perspetiva de multiculturalidade",
  subtitulo: "Estudo de caso · Caetano & Mira (2012)",
  pdf: caetanoMiraAsset.url,
  pergunta:
    "Será que a comunicação não-verbal contribui — ou não — para a integração de imigrantes em contexto educativo e social multicultural? E de que forma?",
  metodologia: [
    {
      etapa: "Abordagem qualitativa",
      texto:
        "Estudo de caso multicasos, descritivo e indutivo, de inspiração microetnográfica: importam as palavras e os significados, não os números.",
    },
    {
      etapa: "Contexto e participantes",
      texto:
        "Onze adultos imigrantes do Leste da Europa (Bulgária, Ucrânia, Roménia, Arménia e Moldávia), com cerca de 45 anos, num curso pós-laboral do programa «Português para Todos», em Samora Correia.",
    },
    {
      etapa: "Recolha e análise",
      texto:
        "Entrevistas gravadas e transcritas e observação direta registada em caderno de notas, seguidas de análise de conteúdo por categorias (contributos positivos e negativos).",
    },
  ],
  resultados: [
    "Diagramas e imagens funcionam como contributos positivos, facilitando o entendimento tanto na sala de aula como no dia a dia.",
    "Os gestos ilustradores, que acompanham a fala, ajudam a esclarecer e a completar a mensagem.",
    "Os emblemas (gestos simbólicos) que não são comuns às duas culturas geram confusão — por exemplo, nas despedidas.",
    "O tempo dedicado às refeições favorece a convivência; já os atrasos habituais dos portugueses causam estranheza.",
    "O volume de voz elevado dos portugueses chega a ser interpretado como zanga, até os imigrantes perceberem que é o tom comum da conversa.",
  ],
  conclusao:
    "A comunicação não-verbal tem contributos positivos e negativos para a integração destes imigrantes. Os negativos nascem sobretudo das diferenças culturais, mas são rapidamente ultrapassados através de um processo de aculturação, deixando de ser um obstáculo à integração.",
  referencias: [
    "Caetano, S. V., & Mira, A. R. (2012). Contributos da comunicação não-verbal na integração social, cultural e educativa de imigrantes numa perspetiva de multiculturalidade – um estudo de caso. Universidade de Évora.",
    "Hall, E. T. (1994). A linguagem silenciosa. Relógio d'Água.",
    "Bogdan, R., & Biklen, S. (1994). Investigação qualitativa em educação. Porto Editora.",
  ],
  reflexao: {
    titulo: "Reflexão crítica",
    blocos: [
      "Numa sociedade cada vez mais multicultural, a comunicação não-verbal assume um papel fundamental nas relações interpessoais e nos processos de integração. Contudo, importa reconhecer que esta forma de comunicação não é universal, uma vez que gestos, expressões faciais, tom de voz, aparência ou comportamentos podem assumir significados diferentes consoante o contexto cultural.",
      "Neste sentido, considero que um dos maiores desafios de uma sociedade plural não é apenas aprender a comunicar com pessoas culturalmente diferentes, mas desenvolver a capacidade de questionar a forma como interpretamos aquilo que observamos. Esta é uma dimensão importante da interculturalidade crítica, que nos leva a refletir sobre os nossos próprios valores e padrões culturais. Muitas vezes, julgamos inconscientemente os comportamentos dos outros com base naquilo que consideramos socialmente aceite, esquecendo que os nossos próprios códigos de comunicação são também construções sociais.",
      "Esta questão torna-se particularmente importante em educação, onde professores e educadores contactam com pessoas com diferentes formas de expressão. O profissional de educação deve desenvolver uma postura de abertura e sensibilidade intercultural, evitando interpretações precipitadas e criando ambientes onde diferentes formas de comunicação sejam reconhecidas e respeitadas.",
      "Considero particularmente relevante a questão da aculturação, identificada por Caetano e Mira. O estudo mostra que alguns participantes foram alterando alguns dos seus comportamentos para se aproximarem dos padrões da sociedade portuguesa. Embora esta adaptação possa facilitar a integração, também levanta uma questão: até que ponto é necessário que uma pessoa altere a sua forma de comunicar, vestir ou expressar a sua identidade para ser aceite numa sociedade diferente? Se não o fizer, será marginalizada?",
      "Questiono também se não estaremos perante um processo de assimilação, em vez de uma verdadeira integração intercultural. Enquanto a aculturação resulta do contacto entre culturas e pode envolver mudanças de ambas as partes, a assimilação implica uma aproximação à cultura dominante, podendo levar os indivíduos a abandonar ou desvalorizar características da sua cultura de origem.",
      "Podemos ainda interrogar por que motivo são os imigrantes que sentem necessidade de modificar a sua aparência e os seus comportamentos para serem aceites, em vez de também a sociedade de acolhimento procurar compreender e valorizar essas diferenças.",
      "Esta reflexão aproxima-se do discurso da interculturalidade crítica, que não se limita ao reconhecimento da diversidade, mas procura questionar as relações de poder e as desigualdades que podem existir entre diferentes grupos culturais. Assim, não basta que os indivíduos aprendam os códigos da sociedade onde se inserem; é igualmente importante que essa sociedade esteja disponível para questionar os seus próprios padrões e reconhecer outras formas de comunicar e viver.",
      "Na minha perspetiva, a integração não deve significar a perda ou o abandono de características culturais próprias. O contacto entre culturas deve permitir a aprendizagem e a adaptação mútua, mas também o reconhecimento de que os nossos próprios códigos e comportamentos não são universais. Por isso, é importante evitar julgamentos baseados apenas naquilo que consideramos habitual ou correto.",
    ],
    fecho:
      "Integrar passa por criar condições para que diferentes culturas possam coexistir, dialogar e aprender umas com as outras.",
  },
  notasMetodologia: {
    titulo: "Notas sobre a metodologia",
    blocos: [
      "Apesar da metodologia utilizada ser adequada e das questões de investigação serem pertinentes, a investigação apresenta algumas limitações em relação a esta abordagem.",
      "A amostra constituída por apenas onze imigrantes provenientes de países da Europa de Leste representa uma diversidade cultural limitada. Ao incluir pessoas de outras origens culturais, com diferentes experiências, poderíamos perceber melhor a diversidade de significados atribuídos à comunicação não-verbal.",
      "Outro aspeto que merece reflexão é o facto de a investigação analisar a integração sobretudo a partir das experiências dos imigrantes. Embora esta perspetiva seja o foco central, teria sido interessante compreender as perceções da comunidade de acolhimento. Dessa forma, seria possível compreender não só as dificuldades sentidas pelos imigrantes, mas também a forma como a cultura de acolhimento facilita ou dificulta a sua integração.",
      "As perguntas de investigação poderiam ter sido formuladas de forma mais abrangente e crítica. Centraram-se demasiado no contributo da comunicação não-verbal para a integração dos imigrantes, o que acaba por transmitir a ideia de que cabe a estes adaptar-se aos códigos culturais da sociedade de acolhimento.",
      "Seria relevante explorar as dificuldades de comunicação e se resultam das diferenças culturais, de preconceitos ou interpretações erradas por parte dos interlocutores. Seria igualmente interessante questionar de que forma a sociedade portuguesa interpreta os comportamentos não-verbais de pessoas de outras culturas e até que ponto está disponível para reconhecer e respeitar essas diferenças.",
    ],
  },
};

export const reflexao = {
  citacao: {
    texto: "Ninguém educa ninguém, ninguém educa a si mesmo, os homens educam-se entre si, mediatizados pelo mundo.",
    autor: "Paulo Freire",
  },
  paragrafos: [
    "Quando comecei esta unidade curricular, pensava na interculturalidade como um tema — algo a 'tratar' em determinadas datas ou atividades. Ao longo do semestre, percebi que é sobretudo uma postura: um modo de olhar, escutar e organizar a sala de aula.",
    "As leituras deram-me linguagem para nomear coisas que já sentia, mas não sabia explicar. Os trabalhos práticos, sobretudo o trabalho a pares e o de grupo, mostraram-me que a diversidade também existe entre nós, estudantes, e que negociar perspetivas é já um exercício intercultural.",
    "O maior desafio foi confrontar os meus próprios estereótipos. Não foi confortável, mas foi necessário. Saio com mais perguntas do que certezas — e parece-me que é esse o ponto de partida certo.",
  ],
  aprendizagens: [
    "Distinguir multicultural de intercultural.",
    "Reconhecer abordagens folclóricas e superá-las.",
    "Valorizar as línguas maternas dos alunos.",
    "Envolver as famílias como parceiras.",
  ],
  futuro:
    "Quero levar para o estágio o hábito de perguntar, antes de cada atividade: de quem é esta história? Quem fica de fora? Como posso abrir espaço para outras vozes?",
};

export const outrasAtividades = {
  posicionamento: {
    mapeamento: {
      titulo: "Mapeamento da minha posição e das colegas",
      texto:
        "Elaboração de uma colagem que espelhe a minha posição e apresentação à turma, ligando-a com as colagens das colegas.",
      leituraApoio: {
        titulo: "Leitura de apoio",
        referencia: "Caetano, A. P., Gmaf, A., Pereira, C., Rodrigues, I., Inverneiro, M., Siegmund, S., & Sambé, V. R. (2026). Educação intercultural crítica no ensino superior – cruzando narrativas na primeira pessoa. Comparative Cultural Studies: European and Latin American Perspectives, 22, 1–29.",
        doi: "https://doi.org/10.46661/CCSELAP-13170",
        pdf: caetano2026Asset.url,
        botao: "Ler",
      },
      colagemPessoal: {
        src: colagemJoniAsset.url,
        largura: 1230,
        altura: 1103,
        texto: [
          "Esta colagem representa a minha posição no mundo. Nela está presente a minha experiência enquanto pessoa trans e queer, que pertence a uma minoria muitas vezes invisibilizada e discriminada. O símbolo trans sobre a flor e a expressão «fiar e a desfiar» lembram que a identidade não é fixa: vai-se construindo, desfazendo e voltando a construir ao longo da vida.",
          "A rede que atravessa a colagem simboliza a minha rede de apoio — as pessoas que me amam, me aceitam e com quem posso ser verdadeiramente eu — e que considero o meu maior privilégio. Os grafitis e as cores intensas representam a resistência e a luta da comunidade trans e LGBTQIA+, da qual faço parte. Por fim, os óculos com a espiral dourada simbolizam o olhar com que vejo o mundo ao meu redor: um olhar moldado por estas experiências, mais atento às desigualdades, às diferenças e às pessoas que ficam à margem.",
        ],
      },
      imagens: [
        { src: colagemPos1Asset.url, largura: 1600, altura: 1200 },
      ],
      reflexaoPartilha:
        "O cruzamento das diferentes narrativas da turma permitiu-me refletir sobre a minha posição, mas também conhecer e compreender a forma como as minhas colegas se posicionam perante as questões do privilégio e da desigualdade. Ao ouvir as suas experiências, percebo que existem realidades e perspetivas diferentes das minhas, o que me leva a questionar algumas ideias que tinha como adquiridas e a reconhecer situações que talvez nunca tivesse considerado. Ao mesmo tempo, ouvir as outras pessoas também me faz olhar novamente para mim, para a minha história e para a forma como interpreto determinadas situações. Sinto que este exercício de partilha é importante precisamente por nos permitir sair um pouco da nossa própria bolha e perceber que a forma como vemos o mundo é também influenciada pelas experiências e pelo lugar que ocupamos na sociedade. Assim, o olhar das minhas colegas não substitui o meu, mas ajuda-me a questioná-lo, a ampliá-lo e a compreender melhor tanto as diferenças como aquilo que temos em comum.",
    },
    titulo: "Reflexão sobre posicionamento de privilégio e opressão",
    eu: "Joni Freitas, pessoa não binária trans e queer de 24 anos. Sou licenciado em Biorrecursos e encontro-me atualmente a frequentar o Mestrado em Educação e Formação. Nasci e cresci em Lisboa, sou branco e provenho de uma família de classe média-alta, o que me proporcionou condições de vida privilegiadas. Tive acesso a uma educação de qualidade e a diversas experiências, incluindo viagens. Vivo no Porto há cerca de cinco anos e sou sortudo por estar rodeado de pessoas que me apoiam, me amam e com quem posso ser verdadeiramente eu. Atualmente, trabalho como explicador e tutor de crianças entre os 10 e os 14 anos, uma experiência que me permite estar próximo de diferentes realidades e contribuir para o seu percurso educativo. Sou apaixonado pela arte drag e profundamente ligado à comunidade queer, sendo também ativista pelos direitos das pessoas trans e LGBTQIA+.",
    blocos: [
      {
        mote: "na posição de privilégio como…",
        texto: [
          "“homem” branco europeu de classe média alta, com boas possibilidades económicas, habitação, alimentação, saúde e direitos básicos assegurados e com liberdade de expressão para ser quem sou no meu país de residência.",
        ],
      },
      {
        mote: "e percebendo-me na posição de desigualdade e injustiça em relação a…",
        texto: [
          "às pessoas cisgénero, sobretudo no que diz respeito ao reconhecimento da minha identidade de género, à discriminação e à necessidade constante de afirmar quem sou. Enquanto pessoa trans e não binária, vivo numa sociedade que continua a funcionar maioritariamente segundo uma lógica binária de género, onde as identidades que não correspondem às normas tradicionais são frequentemente questionadas, invisibilizadas ou desvalorizadas. Para não falar que a minha existência está em causa e é ilegal em vários países.",
          "Também no acesso à saúde, encontro profissionais de saúde sem formação adequada sobre identidades trans e não binárias e no mercado de trabalho por sofrer discriminação nos processos de recrutamento pela maneira como me apresento.",
          "Enquanto pessoa queer, também reconheço que vivo numa sociedade ainda profundamente marcada pela heteronormatividade e por expectativas tradicionais relativamente ao género, à sexualidade, às relações e à família. Por vezes, sinto que a minha existência desafia aquilo que é socialmente considerado normal ou esperado, o que pode colocar-me numa posição de maior exposição ao julgamento, à discriminação e à incompreensão.",
          "E, em relação ao ambiente familiar instável durante a minha infância e à normalização da violência e agressividade como forma de amor pelo meu pai ao crescer.",
        ],
      },
      {
        mote: "consciente dessas dimensões e fatores estruturais e culturais, tais como…",
        texto: [
          "o racismo, o classismo, a heteronormatividade, a cisnormatividade, o patriarcado, a discriminação de género, a queerfobia e a desigualdade no acesso à educação, saúde, habitação e oportunidades profissionais. Reconheço que estas estruturas influenciam a forma como diferentes pessoas são tratadas, representadas e integradas na sociedade, criando privilégios para umas e barreiras para outras. Estou consciente de que as desigualdades não resultam apenas de experiências individuais, mas também de fatores estruturais e culturais profundamente enraizados na sociedade.",
        ],
      },
      {
        mote: "resisto/luto pela sua transformação através de…",
        texto: [
          "a participação em manifestações e iniciativas de ativismo pelos direitos humanos e das pessoas trans e queer, pela liberdade, pelos direitos das mulheres e da promoção de uma educação mais inclusiva e consciente junto das crianças com quem trabalho, e da minha própria formação, nomeadamente através da frequência do Mestrado em Educação e Formação. Procuro também desenvolver uma consciência crítica sobre a minha posição social, reconhecendo os privilégios de que beneficio e as desigualdades que atravessam a minha experiência.",
          "E da minha própria existência!",
        ],
      },
      {
        mote: "junto com…",
        texto: [
          "a minha comunidade, associações, movimentos sociais e pessoas que lutam pela igualdade, pela inclusão e pelo reconhecimento da diversidade.",
        ],
      },
    ],
    fecho:
      "Acredito que reconhecer os meus privilégios económicos, sociais e raciais também implica reconhecer as situações em que sou alvo de discriminação e compreender que outras pessoas podem enfrentar formas de desigualdade ainda mais profundas, resultantes de diferentes fatores, como a origem étnica, a classe social, a identidade de género, a orientação sexual ou a deficiência.",
  },
  mediacao: {
    titulo: "Reflexões sobre mediação",
    definicao: {
      titulo: "O que é a mediação?",
      texto:
        "A mediação é um processo que procura facilitar a comunicação e a resolução de conflitos através da intervenção de uma terceira pessoa, um mediador. O seu papel é ajudar as partes a dialogar e a compreender os diferentes pontos de vista para chegar a um entendimento. A sua função não é decidir por elas, muito menos apresentar soluções que tenham de ser aceites; é, sim, acompanhar o processo para que os envolvidos encontrem uma solução sustentável para ambas as partes.",
    },
    objetivos: {
      titulo: "Objetivos da mediação",
      itens: [
        "Prevenir e resolver conflitos.",
        "Facilitar e melhorar a comunicação entre as partes.",
        "Promover a compreensão e o respeito pelos diferentes pontos de vista.",
        "Fortalecer as relações interpessoais e comunitárias e melhorar a convivência.",
        "Desenvolver a autonomia e o empoderamento das comunidades.",
        "Valorizar a diferença e promover o respeito pela diversidade cultural.",
        "Combater preconceitos, estereótipos, situações de desigualdade, a exclusão e as injustiças sociais.",
        "Contribuir para uma sociedade mais inclusiva e coesa.",
        "Promover a participação cidadã e democrática.",
        "Promover o reconhecimento mútuo e o sentimento de pertença.",
        "Contribuir para a transformação social.",
      ],
    },
    principios: {
      titulo: "Princípios da mediação",
      texto: "A mediação rege-se por alguns princípios fundamentais:",
      itens: [
        "Imparcialidade",
        "Neutralidade",
        "Confidencialidade",
        "Voluntariedade",
        "Autonomia",
        "Participação ativa",
        "Diálogo",
        "Reconhecimento mútuo",
        "Cooperação",
        "Transformação social",
      ],
    },
    vertentes: {
      titulo: "Vertentes da mediação intercultural",
      itens: [
        {
          titulo: "Preventiva",
          texto:
            "Procura facilitar a comunicação e a compreensão entre pessoas com diferentes referências culturais, evitando que as diferenças possam dar origem a conflitos.",
        },
        {
          titulo: "Reabilitadora ou resolutiva",
          texto:
            "Atua quando o conflito já existe, procurando facilitar o diálogo e ajudar as partes a encontrar uma forma de o resolver.",
        },
        {
          titulo: "Criativa",
          texto:
            "Procura ir além da resolução do conflito, promovendo novas formas de relacionamento, entendimento e convivência entre as partes.",
        },
      ],
    },
    comunitaria: {
      titulo: "Mediação comunitária",
      texto:
        "A mediação comunitária procura fortalecer as relações dentro de uma comunidade ou entre diferentes comunidades.",
      itens: [
        {
          titulo: "Mediação intercultural",
          texto: "Promove o diálogo, o respeito e a compreensão entre pessoas de diferentes culturas.",
        },
        {
          titulo: "Mediação linguística",
          texto:
            "Facilita a comunicação entre pessoas que falam línguas diferentes ou têm dificuldades em compreender-se.",
        },
        {
          titulo: "Mediação de conflitos",
          texto: "Ajuda pessoas ou grupos em conflito a dialogar e a encontrar soluções em conjunto.",
        },
      ],
    },
    referencias: {
      titulo: "Referências",
      itens: [
        {
          texto:
            "Dabaj, A. L. (2007). Retos en los contextos multiculturales: Competencias interculturales y resolución de conflictos. Fundación Secretariado Gitano.",
          url: "https://www.gitanos.org/upload/67/13/1.4.0-FUN-ret_Retos_en_Contextos_Multiculturales.pdf",
        },
        {
          texto:
            "Freire, I., & Caetano, A. P. (2014). Mediação em contexto comunitário: Etnografia crítica de um caso. Devenir: Revista de Estudios Culturales y Regionales, 32, 41–58.",
          url: "http://hdl.handle.net/10451/12311",
        },
      ],
    },
  },
};
