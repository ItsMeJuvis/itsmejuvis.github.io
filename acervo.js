// Cada item corresponde a uma galeria ou a um filme.
// Os números apontam para as imagens com a mesma chave em capas/ e arte/.
const areas = [
  {id:"campanhas", nome:"Campanhas", projetos:[
    ["ABStartups","O kit para toda startup",[93],"O que cabe na caixa de ferramentas de uma startup? Slack, AWS e até um foguete pronto pra decolar."],
    ["Protechtor","O vidro que salva",[95],"Como mostrar um vidro quase invisível? Deixei um feixe de luz dar a pista, bem em cima do carro."],
    ["Freixenet","Célébrez l’amour",[98,99,20],"Reparou na linha dourada? Ela desenha uma garrafa de espumante em volta de quem está brindando."],
    ["Ajinomoto","Mural ilustrado",[26],"Picar, temperar, provar. Uma cena puxa a outra nesse mural que vai da cozinha à mesa."],
    ["Humboldt","Novo app",[22],"Enrolei os braços do personagem para anunciar uma novidade que promete desenrolar a rotina do colégio."],
    ["Keldog","O bifinho mais suculento",[23],"O bifinho atravessa a cena como um cometa. No rastro, os ingredientes que fazem o focinho trabalhar."],
    ["Comtec","Não deixe espaço para falhas",[100],"Um recorte de luz azul revela o carro. No detalhe, uma amostra de cada material usado na proteção balística."],
    ["Sertrading","Institucional e Great Place to Work",[28,29,30,27],"De megafone e luneta em mãos, a equipe toma conta da cidade e até da janelinha do avião."],
    ["Eurofarma","Dia do Genérico",[21,25],"Na comemoração dos genéricos, até o número 20 ganhou festa. Ele virou um par de balões de aniversário."],
    ["Azul Mob","Sempre em movimento",[24],"A van já está de saída. As curvas em tons de azul dão movimento à peça antes mesmo de a gente ler a chamada."],
    ["MAM","Convenção de vendas",[31],"Uma volta ao mundo em uma só imagem. Para a convenção de vendas de 2023, a equipe inteira se reúne em torno do planeta."]
  ]},
  {id:"filmes", nome:"Filmes", projetos:[
    ["Dori","Verão",["verao"],"Quem disse que girafa não pega onda? A turma da Dori trocou a savana por um parque aquático de doces.",null,"01:38"],
    ["Freixenet","Célébrez l’amour",["freixenet"],"Dez segundos entre a pista de skate e o brinde. A câmera chega tão perto do rótulo que a garrafa vira a própria cena.",null,"00:10"],
    ["Protechtor","Reposicionamento da marca",["protechtor"],"A largada é na Stock Car. Depois, o filme sai da pista para mostrar a nova identidade, o site e os bastidores dos testes.",null,"02:02"],
    ["Mercado Livre","Corrida",["corrida"],"Uma corrida em que cada carro parece ter saído de uma época diferente. Vale reparar em quem está ao volante.",null,"01:27"],
    ["Protechtor & Comtec","Painel para a feira Abrablin",["abrablin"],"Um minuto de feira em tela grande. As camadas se separam no ar e a gente vê como cada material entra em cena.",null,"01:00"],
    ["Catupiry","Manifesto",["catupiry",94],"Conforme a mesa enche de gente, o filme ganha cor. Guardei um quadro do storyboard pra você comparar com a cena.",null,"02:12"],
    ["Cummins","GSS Kickoff",["cummins"],"Até os motores viraram peças de montar. Um mundo em miniatura abre o encontro da equipe GSS.",null,"02:32"],
    ["Dori","Halloween",["halloween"],"Uma montanha-russa liga o Dia das Crianças ao Halloween. Na campanha Animação & Gostosuras, a última parada é a gôndola.",null,"02:47"],
    ["Deceuninck","Institucional",["deceuninck"],"A primeira janela emoldura uma cena de casa. Daí a câmera leva a gente pra fábrica e mostra como tudo se encaixa.",null,"01:23"]
  ]},
  {id:"catalogos", nome:"Catálogos", projetos:[
    ["Kelco Pet Care","Linhas para cães e gatos",[42,43,44,45],"Cachorro de um lado, gato do outro. As cores das embalagens ajudam a encontrar cada família de produtos no catálogo."],
    ["Protechtor & Comtec","Proteção balística",[101],"O que tem por dentro de um vidro blindado? As páginas alternam carros em cena e detalhes das camadas de proteção."],
    ["L’Occitane","Coleções, presentes e edições sazonais",[46,47,48,49,50,52,51,53,54],"Do amarelo da Immortelle às luzes de Natal, cada coleção ganhou sua própria paleta. Tem ideia de presente até pra quem foi só folhear."],
    ["Ajinomoto","Catálogo de produtos",[32,33,34,35,36],"Um passeio pela despensa da Ajinomoto. As embalagens ficam à mão e as tabelas ajudam a comparar os produtos."],
    ["Deceuninck Belgium","Portas e janelas",[41,37,38,39,40],"Primeiro, a vista da sala. Depois, um olhar de perto para os perfis e acabamentos das portas e janelas."]
  ]},
  {id:"pdv", nome:"PDV", titulo:"Ponto de venda", projetos:[
    ["Kopke","Displays, ambientação e acessórios",[96,108,111,103,104,109,105,106,102,110,107],"Do display da Travellers Collection ao último cubo de gelo, a Kopke ocupa o balcão e ganha a área externa com a linha Kopke On Ice."],
    ["MAM","Gôndola e displays de chão e balcão",[86,85,83,84],"Tem peça pra ser vista lá do começo do corredor e tem peça pra olhar de pertinho, no balcão."],
    ["L’Occitane","Vitrine botânica",[89],"Maracujá de um lado, cana-de-açúcar do outro. As plantas saem dos rótulos e tomam conta da vitrine."],
    ["Linea","Stopper e wobbler",[81,82],"Uma promoção, dois jeitos de chamar atenção. O stopper avança pelo corredor e o wobbler fica ali, na beirada da prateleira."],
    ["Ajinomoto","Materiais de loja",[87],"Quanto espaço uma marca ocupa no mercado? Aqui dá pra passear dos pequenos avisos na gôndola aos expositores de chão."],
    ["Várias marcas","Painel de materiais de PDV",[88],"Uma volta pela loja em miniatura. Juntei displays, mobiliário e impressos para mostrar como cada peça encontra seu lugar."]
  ]},
  {id:"embalagens", nome:"Embalagens", projetos:[
    ["Simply Kids","Laranja e uva",[68,69],"A laranja e a uva ganharam rosto, braços e pernas. Agora é só escolher quem vai pra lancheira.","#ffb9da"],
    ["Baobá","Cafés",[65],"O traço dourado passeia pelos dois pacotes. Verde para o Premium, preto para o Intenso. Qual vai passar hoje?","#e7c592"],
    ["Pipicat","Bianco Lavanda",[70],"A lavanda deu o tom lilás ao pacote. Já o gato resolveu aparecer de cabeça pra baixo.","#c5bcff"],
    ["Activia ActPro","Whey de morango",[67],"O verde da Activia abre espaço para o nome na vertical. Os morangos entregam o sabor antes da primeira leitura.","#ffc8b5"],
    ["Ducoco","Leite de coco",[73],"O coco partido dá uma pista do que vem na caixinha. O verde e o branco fazem o resto.","#b6ecde"],
    ["Maguary","Vitakids",[75],"Morango e laranja dividiram a lancheira com uma família de super-heróis. Cada sabor ganhou seu personagem.","#ffdf77"],
    ["CanAmor","Clásico",[71],"Um gato espiando por trás do pacote e outro em plena ação. A versão Clásico ganhou um verde fácil de reconhecer.","#d7ecfe"],
    ["Livva","Suplementos",[74],"Rosa para o colágeno, cinza para a luteína. Os recortes em roxo mantêm os dois frascos na mesma família.","#edccf1"],
    ["OAZ","Kit de cuidados",[72],"A graça começa na abertura. Por fora, letras coloridas. Por dentro, cada produto encaixado no seu cantinho.","#ffe6c3"]
  ]},
  {id:"redes-sociais", nome:"Redes sociais", projetos:[
    ["Bardo & Quitutes","Conteúdo para Instagram",[13],"Mesa de boteco em nove quadradinhos. Entre um bolinho e outro, tem receita, convite pra dividir a porção e cerveja gelada."],
    ["Ajinomoto","Produtos e receitas",[12],"O tempero aparece no celular e a receita abre no computador. Um gostinho do trabalho com Sazón, AJI-SAL e Receita de Casa."],
    ["Eurofarma","Intragel",[14],"Uma estátua de língua de fora? Valeu até essa brincadeira nas colagens em roxo e azul da campanha de Intragel."],
    ["Humboldt","Comunidade escolar",[15],"Tem recado de férias, homenagem aos pedagogos e até festa dos avós em alemão. Um pedacinho do calendário do colégio."],
    ["Kelcat","Carrossel para gatos",[16],"Como entreter um gato cheio de energia? Entre um petisco e uma soneca, os posts dão cinco ideias."],
    ["Keldog","Carrossel para cães",[17],"Seu parceiro de treino tem quatro patas? O carrossel traz três esportes pra praticar com ele."],
    ["Pipicat","Conteúdo para tutores",[18],"Da primeira visita à caixa de areia aos motivos pra adotar um gato preto, tem dica pra quem está virando gateiro."],
    ["Yamá","Cuidados com os cabelos",[19],"Enquete, desafio e novidade pra rotina do cabelo. O público também entra na conversa e escolhe seu favorito."]
  ]},
  {id:"sites-e-apps", nome:"Sites e apps", projetos:[
    ["São Luiz","Prêmios que valem Douro",[92],"A promoção começa entre as vinhas do Douro. Role a página ampliada para conhecer os vinhos, os prêmios e o formulário."],
    ["Várias marcas","Interfaces digitais",[91,90],"Receitas, bebidas e serviços dividem o mesmo monitor. Em cada tela, a primeira pergunta foi onde a pessoa vai querer clicar.","#e1e4fd"]
  ]}
]
const legendas = {
  "20": "Peça vertical",
  "21": "Dia do Genérico",
  "25": "20 anos de genéricos Eurofarma",
  "27": "Comunicação institucional · Comércio exterior",
  "28": "Great Place to Work · Megafone",
  "29": "Great Place to Work · Cidade",
  "30": "Great Place to Work · Avião",
  "32": "Sazón",
  "33": "VONO",
  "34": "Azeites Terrano",
  "35": "Bebidas MID Zero",
  "36": "Sopas VONO",
  "37": "Portas e ambientes",
  "38": "Janelas e detalhes de perfil",
  "39": "Ficha técnica",
  "40": "Perfis e acabamentos",
  "41": "Capas e linhas de produtos",
  "42": "Capa e abertura",
  "43": "Linha Keldog Dental",
  "44": "Linha Kelcat",
  "45": "Linha Pipicat",
  "46": "Capa · Flor de Immortelle",
  "47": "Immortelle e linha Amêndoa",
  "48": "Cuidados com a pele e presentes",
  "49": "Harmonie · Cuidados faciais",
  "50": "Seleção de páginas internas",
  "51": "Abertura · Cuidados faciais",
  "52": "Capas · Best Friday e Natal",
  "53": "Dupla de páginas · Immortelle",
  "54": "Cuidados com a pele · Páginas em rosa",
  "68": "Suco de laranja",
  "69": "Suco de uva",
  "81": "Stopper de gôndola",
  "82": "Wobbler de prateleira",
  "83": "Display de chão para bombas de leite",
  "84": "Display duplo de balcão para bombas de leite",
  "85": "Display de chão institucional",
  "86": "Gôndola com testeira e sinalização de corredor",
  "90": "Receitas, bebidas e serviços",
  "91": "Receitas, bebidas e promoção",
  "94": "Storyboard · A mesa em família",
  "96": "Travellers Collection · Display de balcão",
  "98": "Brinde no terraço",
  "99": "Rosé Royal e espumante branco",
  "102": "Kopke On Ice · Porta-copos",
  "103": "Kopke On Ice · Cadeira de praia",
  "104": "Kopke On Ice · Cubo promocional",
  "105": "Kopke On Ice · Balde de gelo",
  "106": "Kopke On Ice · Suporte para porta-copos",
  "107": "Kopke On Ice · Sacola para garrafa",
  "108": "Painel para fotos",
  "109": "Kopke On Ice · Letreiro luminoso",
  "110": "Kopke On Ice · Misturador de bebidas",
  "111": "Kopke On Ice · Ombrelone",
  "catupiry": "Filme · Manifesto"
}
const termosAlternativos = {52:'Black Friday'}
const parceiros = [
  ['Ajinomoto',55],['Eurofarma',58],['Kelco',64],['Humboldt',59],['MAM',61],
  ['Britvic',63],['L’Occitane',60],['Deceuninck',56],['Sertrading',62],['Ducoco',57]
]
