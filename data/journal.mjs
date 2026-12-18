export default {
 "journals": [
  {
   "_id": "JDfVPzoWPOLyhCCa",
   "name": "Informações do Sistema LANCER"
  }
 ],
 "pages": [
  {
   "_id": "3VVd9FeG9bFeRzkv",
   "journal": "JDfVPzoWPOLyhCCa",
   "name": "Migrando de 1.X -> 2.X",
   "type": "text",
   "sort": -100000,
   "title": {
    "show": true,
    "level": 1
   },
   "text": {
    "format": 1,
    "content": "<h2>Migração de 1.X — o que você precisa saber</h2><p>O sistema Lancer passou por uma mudança bastante significativa desde as versões 1.x, incluindo simplificações na maior parte do modelo de dados, bem como a remoção das nossas mentes-máquina. Mais importante ainda, o Foundry evoluiu bastante como plataforma, permitindo uma boa limpeza em como armazenamos e trabalhamos com os dados. Assim, mais uma vez precisamos migrar! As melhorias na forma como o Foundry rastreia e valida dados devem tornar essa operação bem tranquila.</p><p>Infelizmente, seus compêndios do Lancer serão esvaziados para evitar problemas com dados antigos, então você precisará reimportar seus LCPs. Algumas coisas também não são totalmente migráveis, então talvez seja necessário reconectar alguns pontos:</p><ul><li>Mechas existentes podem não estar definidos como mechas ativos de seus pilotos e não receberão bônus HASE etc... Você pode definir o mecha ativo de um piloto na aba \"MECHA//ATIVO\" da ficha dele.</li><li>Implantáveis provavelmente perderão o vínculo com quem os implantou e precisarão ser reconectados.</li><li>Tokens de implantáveis em cenas existentes podem não ficar com o tamanho correto após a migração.</li></ul><h2>O que aconteceu com todos os compêndios?</h2><p>Consolidamos os compêndios do Lancer, aproveitando o novo recurso de pastas dentro dos compêndios. Agora eles estão agrupados pelo tipo de ator que usará os itens do compêndio.</p><p>Além disso, após longa discussão, reduzimos a gordura dos nossos tipos de item. Os seguintes tipos de item agora estão obsoletos:</p><ul><li><code>tags</code> — que agora são rastreadas pelas configurações de mundo para maior eficiência e consistência.</li><li><code>fabricantes</code> — que nunca justificaram de fato ser um \"item\" e agora são apenas uma string em itens licenciados.</li><li><code>sitreps</code> — que tinham suporte precário desde o início e não faziam sentido como item.</li><li><code>ambientes</code> — que podem voltar futuramente, mas que não tinham suporte ou implementação do jeito que queríamos.</li><li><code>facções</code> — que podem voltar futuramente como um tipo de entrada de diário quando isso tiver suporte.</li><li><code>peculiaridades</code> — que pareciam se encaixar melhor como uma simples caixa de texto.</li></ul>",
    "markdown": ""
   }
  },
  {
   "_id": "LVsmG9EfKH9VpVJX",
   "journal": "JDfVPzoWPOLyhCCa",
   "name": "Agradecimentos e Legal",
   "type": "text",
   "sort": -200000,
   "title": {
    "show": true,
    "level": 1
   },
   "text": {
    "format": 1,
    "content": "<h2>Agradecimentos</h2><p><span>Agradecimentos especiais à <a class=\"center\" href=\"https://www.retrogrademinis.com/\">Retrograde Minis</a> pela arte padrão dos nossos tokens.</span></p><div style=\"text-align:center;margin-top:.5em\" class=\"flex-center\"><a href=\"https://www.retrogrademinis.com/\"><img src=\"https://retrograde-minis.nyc3.digitaloceanspaces.com/text/retrograde-logo.png\" alt=\"Retrograde Minis\" /></a></div><p></p><h2>Legal</h2><p>\"Lancer for FoundryVTT\" não é um produto oficial de <em>Lancer</em>; é uma obra de terceiros e não é afiliado à Massif Press. \"Lancer for FoundryVTT\" é publicado sob a <em>Lancer</em> Third Party License.</p><p><em>Lancer</em> é propriedade de Massif Press.</p><div style=\"text-align:center\"><a href=\"https://massifpress.com/legal\"><img src=\"https://massifpress.com/_next/image?url=%2Fimages%2Flegal%2Fpowered_by_Lancer-01.svg&amp;w=640&amp;q=75\" alt=\"Powered by Lancer\" /></a></div>"
   }
  },
  {
   "_id": "gotpldNfOwLxauXi",
   "journal": "JDfVPzoWPOLyhCCa",
   "name": "Migrando de Versões Anteriores",
   "type": "text",
   "sort": 0,
   "title": {
    "show": true,
    "level": 1
   },
   "text": {
    "format": 1,
    "content": "<div class=\"desc-text\"><p><span class=\"horus--subtle\" style=\"white-space:pre\">      BEM-VINDO, LANCER. </span></p> <p><span class=\"horus--subtle\" style=\"white-space:pre\"> AGUARDE ENQUANTO FAZEMOS ALGUMAS ALTERAÇÕES.</span></p> <p><span class=\"horus--subtle\" style=\"white-space:pre\">               (isso não vai doer nada) </span></p></div>\n<p></p>\n<p>Se este diário apareceu automaticamente, a migração de Atores, Itens, Cenas e Tokens está em andamento em segundo plano.</p>\n<p></p>\n<p><strong>NÃO SAIA DA CONTA NEM FECHE O JOGO ENQUANTO AS MIGRAÇÕES ESTIVEREM EM ANDAMENTO!</strong></p>\n<p></p>\n<p>Tenha paciência e aguarde até ver a notificação \"<em>Migração do Sistema LANCER para a versão X.Y.Z concluída</em>\".</p><p>\n</p><p>\n</p><p>Para mais informações sobre o que mudou recentemente, leia as outras páginas deste diário e <a href=\"https://github.com/Eranziel/foundryvtt-lancer/blob/master/CHANGELOG.md\">confira o changelog</a>.</p>\n<h2>Solução de Problemas de Migração</h2>\n<p>Se a migração parecer nunca terminar, ou se ela rodar todas as vezes que você carregar o Foundry, provavelmente está encontrando erros durante o processo de migração e não está sendo concluída corretamente. Aqui estão alguns problemas comuns:</p>\n<ul> <li><b>Tokens não vinculados dentro de cenas dentro de compêndios.</b> Se você tem um compêndio de cenas antigas da v10 ou anterior, você deve: <ul><li>importá-las para o seu mundo v10</li> <li>removê-las do compêndio</li> <li>migrar para o Lancer 2.X/Foundry v11</li> <li>mover as cenas de volta para o compêndio</li> </ul></li> <li><b>Itens de tipos inválidos.</b> Como detalhado na próxima página deste diário, os tipos de item Tag, Fabricante, Sitrep, Ambiente, Facção e Peculiaridade foram descontinuados no Lancer 2.0. Se você tinha itens desses tipos em seu mundo, eles aparecerão na aba Configurações -&gt; Suporte e Problemas -&gt; Problemas de Documentos. <ul><li>Se quiser se livrar desses itens, copie o código a seguir para uma nova macro de script, execute-a e atualize a página. <code>game.items.invalidDocumentIds.map(id =&gt; game.items.getInvalid(id).delete())</code></li> </ul></li> <li><b>Alguns módulos podem interferir no processo de migração.</b> Se nada acima se aplicar a você, desative todos os módulos e deixe a migração terminar; depois reative os módulos que desejar.</li> </ul>"
   }
  },
  {
   "_id": "wk3DjUFGluLea7ve",
   "journal": "JDfVPzoWPOLyhCCa",
   "name": "Bem-vindo ao Lancer 3.0!",
   "type": "text",
   "sort": -150000,
   "title": {
    "show": true,
    "level": 1
   },
   "text": {
    "format": 1,
    "content": "<p>Esta atualização gira principalmente em torno do suporte ao Foundry v13, incluindo muito trabalho em visuais e estilos para funcionar com o estilo moderno do Foundry. Isso pode fazer com que mensagens de chat e diários antigos fiquem com aparência ruim ou fora de lugar; infelizmente, isso não pode ser corrigido automaticamente. </p><p></p><p>Felizmente, as mudanças no modelo de dados de 2.X para 3.X praticamente não existem, então deve haver poucos ou nenhum problema de migração. </p><p></p><p>A partir daqui, pretendemos começar o trabalho de suporte à v14, já que ela foi lançada. Com um pouco de sorte, conseguiremos migrar para a v14 relativamente em breve.</p><p></p><p>Agora, entre no mecha!</p>"
   }
  }
 ]
};
