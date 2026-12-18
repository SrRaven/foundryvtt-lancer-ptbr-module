export const tourLocalizations = {
 "attack-dialog": {
  "lancer.tour.attack-dialog": {
   "title": "Diálogo de Ataque",
   "description": "Usando o diálogo de ataque do HUD deslizante do LANCER",
   "accuracy": {
    "title": "Precisão",
    "content": "Confirme os bônus de Precisão aqui"
   },
   "difficulty": {
    "title": "Dificuldade",
    "content": "Confirme quaisquer penalidades de Dificuldade aqui"
   },
   "template": {
    "title": "Colocar um Modelo de Medição",
    "content": "Se o ataque for um ataque de área (AoE), este botão permitirá colocar um modelo de medição. A roda do mouse gira o modelo e o clique esquerdo confirma o posicionamento. Os alvos serão selecionados automaticamente quando o modelo for posicionado."
   },
   "targeting": {
    "title": "Alvos",
    "content": "Quaisquer alvos, selecionados manualmente ou automaticamente por meio de um modelo, aparecerão aqui, permitindo aplicar bônus e penalidades individuais conforme necessário."
   },
   "finish": {
    "title": "Finalizando",
    "content": "Depois de verificar os alvos, bônus e penalidades, confirme ou cancele aqui."
   }
  }
 },
 "combat": {
  "lancer.tour.combat": {
   "title": "Monitor de Combate",
   "description": "Usando o monitor de combate personalizado do LANCER",
   "combatTab": {
    "title": "Monitor de Combate do LANCER",
    "content": "O LANCER fornece um monitor de combate personalizado com algumas diferenças em relação ao monitor padrão do Foundry"
   },
   "turnOrder": {
    "title": "Ordem de Turno",
    "content": "Como o LANCER não usa uma ordem de turno fixa, os combatentes são exibidos agrupados por lado. PJs e aliados aparecem primeiro, depois os neutros e, por fim, os inimigos. Além disso, o combatente atual aparece primeiro e os combatentes sem turnos restantes na rodada aparecem por último."
   },
   "activateButton": {
    "title": "Botão de Ativação",
    "content": "Para iniciar o turno de um combatente, clique no botão de ativação. Combatentes com várias ativações (turnos) terão um botão para cada ativação."
   },
   "endTurn": {
    "title": "Encerrando Turnos",
    "content": "Os turnos podem ser encerrados clicando no Botão de Desativação do combatente atual ou simplesmente iniciando o turno de outro combatente."
   },
   "combatControls": {
    "title": "Controles de Combate",
    "content": "Os botões de próximo turno e turno anterior foram removidos. Avançar a rodada redefinirá as ativações de todos os combatentes."
   },
   "resetActivations": {
    "title": "Redefinir Ativações",
    "content": "O botão Redefinir Iniciativa redefinirá as ativações de todos os combatentes sem precisar mudar a rodada. As ativações também podem ser redefinidas individualmente pelo menu de contexto de cada combatente."
   },
   "combatSettings": {
    "title": "Configurações de Combate",
    "content": "O menu de configurações foi personalizado para permitir configurar opções específicas do LANCER."
   }
  }
 },
 "lcp": {
  "lancer.tour.lcp": {
   "title": "Importando LCPs",
   "description": "Importe arquivos .lcp para adicionar conteúdo",
   "compendiumTab": {
    "title": "Aba de Compêndios",
    "content": "Os pacotes de conteúdo são importados pela Aba de Compêndios"
   },
   "compendiumManagerButton": {
    "title": "Gerenciador de Compêndios do LANCER",
    "content": "Gerencie os dados básicos e os LCPs importados. Os dados de PNJ não estão incluídos no sistema e precisam ser adicionados aqui."
   },
   "lcpTable": {
    "title": "Tabela de LCPs",
    "content": "Você pode selecionar e importar dados oficiais em massa aqui. Quaisquer LCPs instalados manualmente também aparecerão no final da tabela."
   },
   "lcpUpdate": {
    "title": "Importar / Atualizar em Massa",
    "content": "Clique aqui para instalar ou atualizar todos os LCPs selecionados na tabela."
   },
   "lcpFile": {
    "title": "Seletor de Arquivo",
    "content": "Selecione um arquivo .lcp aqui."
   },
   "lcpImport": {
    "title": "Importar",
    "content": "Depois de selecionar um arquivo, importe o conteúdo dele para os compêndios."
   },
   "clearData": {
    "title": "Limpar Dados",
    "content": "Apaga o conteúdo importado e os dados básicos. Isso NÃO pode ser desfeito; a única forma de restaurar é reconstruir os dados básicos e reimportar os arquivos lcp."
   }
  }
 },
 "npc": {
  "lancer.tour.npc": {
   "title": "Criando PNJs",
   "description": "Crie um PNJ depois que os dados de PNJ tiverem sido importados.",
   "importTheLCP": {
    "title": "Importe um LCP de PNJ",
    "content": "Antes de criar PNJs, você precisa importar um LCP com dados de PNJ, como o do <a href=\"https://massif-press.itch.io/corebook-pdf\">Livro Básico.</a> Abra o Gerenciador de Compêndios e importe seus LCPs de PNJ por lá."
   },
   "compendiumItems": {
    "title": "Itens de PNJ",
    "content": "Os itens para criar PNJs ficam neste pacote de compêndio. Este compêndio ficará vazio até que um lcp com dados de PNJ seja importado."
   },
   "addClass": {
    "title": "Adicionando uma Classe",
    "content": "Arraste uma Classe de PNJ do compêndio para a ficha do PNJ. Você pode clicar na classe para abrir a ficha e personalizá-la."
   },
   "baseFeatures": {
    "title": "Características Base",
    "content": "As características base da Classe estão listadas aqui. Elas serão adicionadas automaticamente ao PNJ quando a Classe for adicionada."
   },
   "optionalFeatures": {
    "title": "Características Opcionais",
    "content": "As Características Opcionais estão listadas aqui. Elas podem ser adicionadas ao PNJ arrastando-as da ficha da Classe para a ficha do PNJ."
   },
   "npcTemplates": {
    "title": "Modelos de PNJ",
    "content": "Modelos de PNJ podem ser adicionados arrastando-os para a ficha. Todas as características base serão adicionadas, e quaisquer características opcionais desejadas podem ser adicionadas arrastando-as da ficha do Modelo, de forma semelhante às características da Classe."
   }
  }
 },
 "pilot-import": {
  "lancer.tour.pilot-import": {
   "title": "Importando Pilotos",
   "description": "Importe um piloto e seus mechas do COMP/CON",
   "compconLogin": {
    "title": "Login no COMP/CON (Opcional)",
    "content": "Você pode entrar em uma conta do COMP/CON usando este menu. Isso não é obrigatório."
   },
   "pilotCloudTab": {
    "title": "Aba de Sincronização",
    "content": "A importação é feita nesta aba da ficha."
   },
   "codeEntry": {
    "title": "Inserir Código",
    "content": "Insira o código de compartilhamento do COMP/CON."
   },
   "download": {
    "title": "Baixar",
    "content": "Depois de inserir um código de compartilhamento, este botão inicia o processo de sincronização."
   },
   "folders": {
    "title": "Pastas",
    "content": "Se um piloto estiver dentro de uma pasta, quaisquer mechas e implantáveis pertencentes ao piloto serão importados para a mesma pasta."
   },
   "jsonImport": {
    "title": "Importação de JSON",
    "content": "Um arquivo JSON de Piloto exportado do COMP/CON pode ser enviado aqui em vez de usar a sincronização na nuvem."
   }
  }
 }
};
export const tourI18n = {
 "lancer": {
  "tour": {
   "attack-dialog": {
    "title": "Diálogo de Ataque",
    "description": "Usando o diálogo de ataque do HUD deslizante do LANCER",
    "accuracy": {
     "title": "Precisão",
     "content": "Confirme os bônus de Precisão aqui"
    },
    "difficulty": {
     "title": "Dificuldade",
     "content": "Confirme quaisquer penalidades de Dificuldade aqui"
    },
    "template": {
     "title": "Colocar um Modelo de Medição",
     "content": "Se o ataque for um ataque de área (AoE), este botão permitirá colocar um modelo de medição. A roda do mouse gira o modelo e o clique esquerdo confirma o posicionamento. Os alvos serão selecionados automaticamente quando o modelo for posicionado."
    },
    "targeting": {
     "title": "Alvos",
     "content": "Quaisquer alvos, selecionados manualmente ou automaticamente por meio de um modelo, aparecerão aqui, permitindo aplicar bônus e penalidades individuais conforme necessário."
    },
    "finish": {
     "title": "Finalizando",
     "content": "Depois de verificar os alvos, bônus e penalidades, confirme ou cancele aqui."
    }
   },
   "combat": {
    "title": "Monitor de Combate",
    "description": "Usando o monitor de combate personalizado do LANCER",
    "combatTab": {
     "title": "Monitor de Combate do LANCER",
     "content": "O LANCER fornece um monitor de combate personalizado com algumas diferenças em relação ao monitor padrão do Foundry"
    },
    "turnOrder": {
     "title": "Ordem de Turno",
     "content": "Como o LANCER não usa uma ordem de turno fixa, os combatentes são exibidos agrupados por lado. PJs e aliados aparecem primeiro, depois os neutros e, por fim, os inimigos. Além disso, o combatente atual aparece primeiro e os combatentes sem turnos restantes na rodada aparecem por último."
    },
    "activateButton": {
     "title": "Botão de Ativação",
     "content": "Para iniciar o turno de um combatente, clique no botão de ativação. Combatentes com várias ativações (turnos) terão um botão para cada ativação."
    },
    "endTurn": {
     "title": "Encerrando Turnos",
     "content": "Os turnos podem ser encerrados clicando no Botão de Desativação do combatente atual ou simplesmente iniciando o turno de outro combatente."
    },
    "combatControls": {
     "title": "Controles de Combate",
     "content": "Os botões de próximo turno e turno anterior foram removidos. Avançar a rodada redefinirá as ativações de todos os combatentes."
    },
    "resetActivations": {
     "title": "Redefinir Ativações",
     "content": "O botão Redefinir Iniciativa redefinirá as ativações de todos os combatentes sem precisar mudar a rodada. As ativações também podem ser redefinidas individualmente pelo menu de contexto de cada combatente."
    },
    "combatSettings": {
     "title": "Configurações de Combate",
     "content": "O menu de configurações foi personalizado para permitir configurar opções específicas do LANCER."
    }
   },
   "lcp": {
    "title": "Importando LCPs",
    "description": "Importe arquivos .lcp para adicionar conteúdo",
    "compendiumTab": {
     "title": "Aba de Compêndios",
     "content": "Os pacotes de conteúdo são importados pela Aba de Compêndios"
    },
    "compendiumManagerButton": {
     "title": "Gerenciador de Compêndios do LANCER",
     "content": "Gerencie os dados básicos e os LCPs importados. Os dados de PNJ não estão incluídos no sistema e precisam ser adicionados aqui."
    },
    "lcpTable": {
     "title": "Tabela de LCPs",
     "content": "Você pode selecionar e importar dados oficiais em massa aqui. Quaisquer LCPs instalados manualmente também aparecerão no final da tabela."
    },
    "lcpUpdate": {
     "title": "Importar / Atualizar em Massa",
     "content": "Clique aqui para instalar ou atualizar todos os LCPs selecionados na tabela."
    },
    "lcpFile": {
     "title": "Seletor de Arquivo",
     "content": "Selecione um arquivo .lcp aqui."
    },
    "lcpImport": {
     "title": "Importar",
     "content": "Depois de selecionar um arquivo, importe o conteúdo dele para os compêndios."
    },
    "clearData": {
     "title": "Limpar Dados",
     "content": "Apaga o conteúdo importado e os dados básicos. Isso NÃO pode ser desfeito; a única forma de restaurar é reconstruir os dados básicos e reimportar os arquivos lcp."
    }
   },
   "npc": {
    "title": "Criando PNJs",
    "description": "Crie um PNJ depois que os dados de PNJ tiverem sido importados.",
    "importTheLCP": {
     "title": "Importe um LCP de PNJ",
     "content": "Antes de criar PNJs, você precisa importar um LCP com dados de PNJ, como o do <a href=\"https://massif-press.itch.io/corebook-pdf\">Livro Básico.</a> Abra o Gerenciador de Compêndios e importe seus LCPs de PNJ por lá."
    },
    "compendiumItems": {
     "title": "Itens de PNJ",
     "content": "Os itens para criar PNJs ficam neste pacote de compêndio. Este compêndio ficará vazio até que um lcp com dados de PNJ seja importado."
    },
    "addClass": {
     "title": "Adicionando uma Classe",
     "content": "Arraste uma Classe de PNJ do compêndio para a ficha do PNJ. Você pode clicar na classe para abrir a ficha e personalizá-la."
    },
    "baseFeatures": {
     "title": "Características Base",
     "content": "As características base da Classe estão listadas aqui. Elas serão adicionadas automaticamente ao PNJ quando a Classe for adicionada."
    },
    "optionalFeatures": {
     "title": "Características Opcionais",
     "content": "As Características Opcionais estão listadas aqui. Elas podem ser adicionadas ao PNJ arrastando-as da ficha da Classe para a ficha do PNJ."
    },
    "npcTemplates": {
     "title": "Modelos de PNJ",
     "content": "Modelos de PNJ podem ser adicionados arrastando-os para a ficha. Todas as características base serão adicionadas, e quaisquer características opcionais desejadas podem ser adicionadas arrastando-as da ficha do Modelo, de forma semelhante às características da Classe."
    }
   },
   "pilot-import": {
    "title": "Importando Pilotos",
    "description": "Importe um piloto e seus mechas do COMP/CON",
    "compconLogin": {
     "title": "Login no COMP/CON (Opcional)",
     "content": "Você pode entrar em uma conta do COMP/CON usando este menu. Isso não é obrigatório."
    },
    "pilotCloudTab": {
     "title": "Aba de Sincronização",
     "content": "A importação é feita nesta aba da ficha."
    },
    "codeEntry": {
     "title": "Inserir Código",
     "content": "Insira o código de compartilhamento do COMP/CON."
    },
    "download": {
     "title": "Baixar",
     "content": "Depois de inserir um código de compartilhamento, este botão inicia o processo de sincronização."
    },
    "folders": {
     "title": "Pastas",
     "content": "Se um piloto estiver dentro de uma pasta, quaisquer mechas e implantáveis pertencentes ao piloto serão importados para a mesma pasta."
    },
    "jsonImport": {
     "title": "Importação de JSON",
     "content": "Um arquivo JSON de Piloto exportado do COMP/CON pode ser enviado aqui em vez de usar a sincronização na nuvem."
    }
   }
  }
 }
};
export default tourLocalizations;
