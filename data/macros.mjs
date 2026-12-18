export default {
 "folders": [
  {
   "_id": "r8tTAPddWnEN8GKi",
   "name": "Modelos de Área"
  },
  {
   "_id": "yxTxiLixDsbyThYC",
   "name": "Núcleo"
  }
 ],
 "macros": [
  {
   "_id": "1CkTdwyl1do6cwqq",
   "name": "Rajada 3",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Burst\",\n    val: 3,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "3KPsYon0LoANWX54",
   "name": "Escanear",
   "command": "const target = game.user.targets.first();\nconst actor = game.user.character\n  || canvas.tokens.controlled[0]?.document?.actor\n  || canvas.scene.tokens.find(t => t.isOwner)?.actor;\nconsole.log(actor);\nif (actor) {\n  return actor.beginScanFlow(target);\n}\n\nui.notifications.error(\"Você não controla nenhum token na cena atual para iniciar um escaneamento!\");"
  },
  {
   "_id": "3qY1JO4MK6uK2znP",
   "name": "Tokens de Ruína",
   "command": "function isBiological(token) {\n  let actorItems = game.actors.filter(x => x.id === token.document.actorId)[0].items;\n  for (let item of actorItems.entries()) {\n    if (item[1].type === \"npc_class\" && item[1].system.role === \"biological\") {\n      console.log(`${token.name} é biológico.`);\n      return true;\n    } else {\n      console.log(`${token.name} não é biológico.`);\n      return false;\n    }\n  }\n}\n\nif (canvas.tokens.controlled.length === 0) {\n  ui.notifications.error(\"Selecione um ou mais tokens.\");\n  return;\n}\ncanvas.tokens.controlled.forEach(async t => {\n  if (isBiological(t)) {\n    ui.notifications.info(`${t.name} é biológico. Ignorando.`);\n    return;\n  }\n  // CONFIG BELOW:\n  // Data path where your images are stored.\n  let IMAGE_PATH = \"lancer-wrecks\";\n\n  // Dictionary for mapping sizes to subdirectories under IMAGE_PATH.\n  // Keys are the potential sizes a LancerActor may have; values are the subdirectory names.\n  // Store your images by size in each subdirectory.\n  let SIZE_PATHS = {\n    0.5: \"S-HALF\",\n    1: \"S1\",\n    2: \"S2\",\n    3: \"S3\",\n    4: \"S4\",\n  };\n\n  // Script:\n  let size = t.actor.system.size;\n  let sizePath = SIZE_PATHS[size];\n  var imgString;\n  if (!!sizePath) {\n    var wreckFileList;\n    try {\n      let wreckFilePicker = await FilePicker.browse(\"data\", `/${IMAGE_PATH}/${sizePath}`);\n      wreckFileList = wreckFilePicker.files;\n      console.log(wreckFileList);\n      let numImages = wreckFileList.length;\n      // Get random number between 1 and N, where n is number of images stored for mech size.\n      let rand = Math.floor(Math.random() * numImages);\n      imgString = wreckFileList[rand];\n    } catch (error) {\n      ui.notifications.warn(`${error}. Ignorando substituição da imagem.`);\n    }\n  } else {\n    ui.notifications.warn(\n      `Configuração de caminho de tamanho ausente para o Tamanho ${size} de ${t.name}. Ignorando substituição da imagem.`\n    );\n  }\n\n  console.log(`Escolhido ${imgString} para ${t.name}`);\n\n  let data = [\n    {\n      _id: t.id,\n      \"texture.src\": imgString,\n    },\n  ];\n\n  canvas.scene.updateEmbeddedDocuments(\"Token\", data);\n  t.actor.update({ \"system.hp\": size * 10, \"system.heat\": 0, \"system.burn\": 0 });\n  game.combat.getCombatantByToken(t.id)?.delete();\n  // t.update(data);\n  // t.refresh();\n});"
  },
  {
   "_id": "60RMdn0E3eKP1EFf",
   "name": "Rajada 1",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Burst\",\n    val: 1,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "B894ctyitQiWjYHT",
   "name": "Cone 7",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Cone\",\n    val: 7,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "CLfrGOyJUjATTvZ3",
   "name": "Explosão 2",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Blast\",\n    val: 2,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "IafOGIkUED3kSTzV",
   "name": "Rajada 2",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Burst\",\n    val: 2,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "JEdudHJ1d7YR88sE",
   "name": "Desmontar/Ejetar",
   "command": "if (!actor?.is_mech()) return;\nconst pilot = await fromUuid(actor.system.pilot?.id);\nif (!pilot) return;\n\ngame.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Blast\",\n    val: 0.1,\n})\n    .placeTemplate()\n    .then(async t => {\n        if (!t) return;\n        const [x, y] = canvas.grid.getTopLeft(t.x, t.y);\n        await TokenDocument.create(\n            { ...pilot.prototypeToken, actorId: pilot.id, x, y },\n            { parent: canvas.scene }\n        );\n        await t.delete();\n    });"
  },
  {
   "_id": "JJibZu1uKQAGTdp2",
   "name": "Token de Estabilização",
   "command": "if (canvas.tokens.controlled.length !== 1) {\n  ui.notifications.error(\"Selecione um e apenas um token\");\n  return;\n}\ncanvas.tokens.controlled[0].actor.beginStabilizeFlow();"
  },
  {
   "_id": "Kc62pGR7j4EUF4UZ",
   "name": "Cone 5",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Cone\",\n    val: 5,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "LoOcxw8etzvFAfzy",
   "name": "Linha 10",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Line\",\n    val: 10,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "Q07qegz0pYbqIk61",
   "name": "Token de Estrutura",
   "command": "if (canvas.tokens.controlled.length !== 1) {\n    ui.notifications.error(\"Selecione um e apenas um token\");\n    return;\n}\ncanvas.tokens.controlled[0].actor.beginStructureFlow();"
  },
  {
   "_id": "RUi3krm3oDSFiIvh",
   "name": "Reparo Completo",
   "command": "if (canvas.tokens.controlled.length !== 1) {\n  ui.notifications.error(\"Selecione um e apenas um token\");\n  return;\n}\ncanvas.tokens.controlled[0].actor.beginFullRepairFlow();"
  },
  {
   "_id": "XaTCb2uKIcV6sr1t",
   "name": "Linha 5",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Line\",\n    val: 5,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "Yx1pdJKNYFKkIYAZ",
   "name": "Arma Mímica",
   "command": "// Calculate a Range for the Mimic Gun.\nasync function getRange() {\n  const roll = await new Roll(\"d20\").roll({ async: true });\n  const text =\n  `<i class=\"cci cci-range i--4\"></i> ${roll.total}` +\n  `&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;::&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;` +\n  `${Math.ceil(roll.total / 2) + 1} ` +\n  `<i class=\"cci cci-kinetic i--4 damage--kinetic\"></i>`;\n  return text;\n}\n\n// Construct HTML message table for chat message.\nasync function buildMessageTable() {\n  const messageTable =  \n    \"<b><h2>Alcances da Arma Mímica</h2></b>\" + \n    \"<p><b>Alcance 1: </b>\" + await getRange() +\n    \"<hr><p><b>Alcance 2: </b>\" + await getRange() +\n    \"<hr><p><b>Alcance 3: </b>\" + await getRange()\n  return messageTable;\n}\n\n// Construct the chat message.\nasync function buildChatData() {\n  return {\n    user: game.user.id,\n    speaker: ChatMessage.getSpeaker(),\n    content: await buildMessageTable()\n  };\n}\n\nChatMessage.create(await buildChatData(), {});"
  },
  {
   "_id": "angOaW77n9ZZZqgq",
   "name": "Pintura Personalizada",
   "command": "// This macro is designed to be used with Triggler from Combat Utility Belt. // Otherwise, it can be used as an alternative to manually using the Structure macro. // It also includes \"destroying\" the Custom Paint Job system in order to check if // it's been used between full repairs.\nlet cpjActor = game.actors.get(canvas.tokens.controlled[0].actor.id); //console.log(cpjActor);\nasync function scratchedThePaint(cpjId) {\n    await cpjActor.update({\"system.hp.value\": 1});\n    await cpjActor.updateEmbeddedDocuments(\"Item\", [{_id: cpjId, 'system.destroyed': true}])\n    return \"Done.\";\n};\nif (canvas.tokens.controlled.length !== 1) {\n    ui.notifications.error(\"Selecione um e apenas um token\");\n    return;\n}\nlet cpj = cpjActor.items.find(\n    i => i.system.lid === \"ms_custom_paint_job\"\n); if (cpj) {\n  if (!cpj.system.destroyed) {\n      console.log(\"Pintura Personalizada encontrada.\");\n      let roll = new Roll('1d6');\n      await roll.roll();\n    const html = await renderTemplate(\n      `systems/${game.system.id}/templates/chat/generic-card.hbs`,\n    {\n      title: \"PINTURA PERSONALIZADA\",\n      description: \"\",\n      roll,\n      roll_tt: await roll.getTooltip(),\n    });\n    const chatData = {\n      type: CONST.CHAT_MESSAGE_TYPES.ROLL,\n      roll: roll,\n      speaker: {\n      actor: cpjActor,\n      token: cpjActor?.token,\n      alias: !!cpjActor?.token ? cpjActor.token.name : null,\n      },\n      content: html,\n    }\n    await ChatMessage.create(chatData);\n    console.log(`Pintura Personalizada rolou ${roll.total}`);\n    if (roll.total === 6) {\n      await scratchedThePaint(cpj._id)\n    } else {\n      await cpjActor.beginStructureFlow();\n    }\n    return;\n  } else {\n    console.log(\"Pintura Personalizada já foi usada.\");\n  }\n} // If we reach here, either the actor doesn't have CPJ or it's already been used. canvas.tokens.controlled[0].actor.beginStructureFlow();"
  },
  {
   "_id": "glR1uJi9Wvaxi3GV",
   "name": "Linha 4",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Line\",\n    val: 4,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "iUNp49vyQUeDshap",
   "name": "Explosão 1",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Blast\",\n    val: 1,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "izxeD8tSbcwmS8Ha",
   "name": "Explosão 3",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Blast\",\n    val: 3,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "j03DzFTa6Ul84pj7",
   "name": "Linha 20",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Line\",\n    val: 20,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "kk1B4eEs5kxMhcMy",
   "name": "Token de Superaquecimento",
   "command": "if (canvas.tokens.controlled.length !== 1) {\n  ui.notifications.error(\"Selecione um e apenas um token\");\n  return;\n}\ncanvas.tokens.controlled[0].actor.beginOverheatFlow();"
  },
  {
   "_id": "klsKVCKAvSgT40Jt",
   "name": "Cone 3",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Cone\",\n    val: 3,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "nI5an6f3UPl6A3xJ",
   "name": "Linha 8",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Line\",\n    val: 8,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "qJ43EOCOQaHnVDh7",
   "name": "Linha 3",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Line\",\n    val: 3,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  },
  {
   "_id": "uTwGjbOT5swOcq3r",
   "name": "Rajada 5",
   "command": "game.lancer.canvas.WeaponRangeTemplate.fromRange({\n    type: \"Burst\",\n    val: 5,\n}).placeTemplate()\n    .then(t => {\n        if (t) game.lancer.targetsFromTemplate(t.id);\n    }\n);"
  }
 ]
};
