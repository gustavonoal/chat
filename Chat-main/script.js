document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const conversationDisplay = document.getElementById('conversation-display');
    const choicesArea = document.getElementById('choices-area');
    const restartButton = document.getElementById('restart-button');
    const messageBox = document.getElementById('message-box');
    const messageText = document.getElementById('message-text');
    const closeMessageBtn = document.getElementById('close-message-btn');

    // --- Conversation Flow Data ---
    // Define the conversation nodes. Each node has a message and an array of choices.
    // Each choice has text and the ID of the next node.
    const conversationNodes = {
        'start': {
            message: 'É uma noite chuvosa. Você está sozinho(a) em casa quando ouve um barulho vindo do porão. As luzes piscam e um vento gelado atravessa o corredor. O que você faz?',
            choices: [
                { text: 'Investigar o barulho', nextNodeId: 'go_basement' },
                { text: 'Ignorar e trancar as portas', nextNodeId: 'lock_doors' },
                { text: 'Ligar para um amigo', nextNodeId: 'call_friend' },
                { text: 'Verificar se há luz', nextNodeId: 'check_lights' },
                { text: 'Ouvir atentamente', nextNodeId: 'listen_darkness' }
            ]
        },
        'listen_darkness': {
            message: 'Você ouve sussurros vindos das paredes e passos arrastados no sótão. O telefone toca, mas a voz do outro lado apenas respira fundo. O que faz?',
            choices: [
                { text: 'Subir ao sótão', nextNodeId: 'go_attic' },
                { text: 'Gritar por socorro', nextNodeId: 'scream_help' },
                { text: 'Fingir que nada está acontecendo', nextNodeId: 'lock_doors' }
            ]
        },
        'go_attic': {
            message: 'No sótão, você encontra uma boneca antiga com olhos vermelhos brilhando no escuro. Ela parece te encarar. O que faz?',
            choices: [
                { text: 'Tocar na boneca', nextNodeId: 'touch_doll' },
                { text: 'Fugir do sótão', nextNodeId: 'run_upstairs' }
            ]
        },
        'touch_doll': {
            message: 'Ao tocar na boneca, você sente uma presença fria atrás de você. Uma mão invisível segura seu ombro. Você tenta gritar, mas não consegue. O que faz?',
            choices: [
                { text: 'Virar rapidamente', nextNodeId: 'see_apparition' },
                { text: 'Fechar os olhos e rezar', nextNodeId: 'pray_darkness' }
            ]
        },
        'see_apparition': {
            message: 'Você vê uma figura espectral com olhos vazios e sorriso distorcido. Ela sussurra: "Você nunca deveria ter vindo aqui..."',
            choices: [
                { text: 'Correr para fora da casa', nextNodeId: 'escape_house' },
                { text: 'Enfrentar o espírito', nextNodeId: 'face_ghost' }
            ]
        },
        'pray_darkness': {
            message: 'A presença some, mas a boneca agora está aos seus pés, sorrindo. Você sente que algo te observa do escuro. O que faz?',
            choices: [
                { text: 'Descer correndo', nextNodeId: 'run_upstairs' },
                { text: 'Quebrar a boneca', nextNodeId: 'break_doll' }
            ]
        },
        'break_doll': {
            message: 'Ao quebrar a boneca, um grito agudo ecoa pela casa. As luzes apagam e você desmaia. Quando acorda, está sozinho(a) e tudo parece normal... ou não.',
            choices: [
                { text: 'Recomeçar história', nextNodeId: 'start' }
            ]
        },
        'face_ghost': {
            message: 'Você encara o espírito, que se aproxima e desaparece em uma névoa fria. Um objeto amaldiçoado cai no chão: um espelho rachado. O que faz?',
            choices: [
                { text: 'Olhar no espelho', nextNodeId: 'look_mirror' },
                { text: 'Ignorar o espelho', nextNodeId: 'run_upstairs' }
            ]
        },
        'look_mirror': {
            message: 'No reflexo, você vê seu próprio rosto distorcido, com olhos negros e um sorriso macabro. Você sente que não está mais sozinho(a) dentro de si.',
            choices: [
                { text: 'Recomeçar história', nextNodeId: 'start' }
            ]
        },
        'scream_help': {
            message: 'Seu grito ecoa, mas é respondido por risadas infantis vindas do porão. O que faz?',
            choices: [
                { text: 'Investigar o porão', nextNodeId: 'go_basement' },
                { text: 'Trancar as portas', nextNodeId: 'lock_doors' }
            ]
        },
        'turn_on_light': {
            message: 'A luz revela apenas caixas e móveis velhos. Mas há uma porta secreta entreaberta e marcas de mãos ensanguentadas na parede. O que faz?',
            choices: [
                { text: 'Abrir a porta', nextNodeId: 'open_secret_door' },
                { text: 'Sair do porão', nextNodeId: 'run_upstairs' },
                { text: 'Tocar nas marcas', nextNodeId: 'touch_blood_marks' }
            ]
        },
        'touch_blood_marks': {
            message: 'Ao tocar nas marcas, você ouve gritos distantes e sente uma dor aguda na mão. Um símbolo aparece em sua pele. O que faz?',
            choices: [
                { text: 'Abrir a porta secreta', nextNodeId: 'open_secret_door' },
                { text: 'Fugir do porão', nextNodeId: 'run_upstairs' }
            ]
        },
        'explore_dark': {
            message: 'No escuro, você tropeça em algo e encontra uma caixa misteriosa. Sente que há algo se movendo dentro dela. O que faz?',
            choices: [
                { text: 'Abrir a caixa', nextNodeId: 'open_box' },
                { text: 'Deixar a caixa e sair', nextNodeId: 'run_upstairs' },
                { text: 'Chutar a caixa', nextNodeId: 'kick_box' }
            ]
        },
        'kick_box': {
            message: 'Ao chutar a caixa, ela se abre e dezenas de baratas saem, subindo pelas suas pernas. Você foge desesperado(a) do porão.',
            choices: [
                { text: 'Recomeçar história', nextNodeId: 'start' }
            ]
        },
        'check_lights': {
            message: 'Você tenta acender a luz, mas ela não funciona. De repente, o telefone toca. O que faz?',
            choices: [
                { text: 'Atender o telefone', nextNodeId: 'answer_phone' },
                { text: 'Ignorar o telefone', nextNodeId: 'ignore_phone' }
            ]
        },
        'answer_phone': {
            message: 'Uma voz misteriosa sussurra: "Saia da casa agora!". O que faz?',
            choices: [
                { text: 'Sair correndo', nextNodeId: 'escape_house' },
                { text: 'Perguntar quem é', nextNodeId: 'ask_who' }
            ]
        },
        'ignore_phone': {
            message: 'O telefone para de tocar, mas você encontra uma foto antiga caída no chão. O que faz?',
            choices: [
                { text: 'Examinar a foto', nextNodeId: 'examine_photo' },
                { text: 'Jogar fora a foto', nextNodeId: 'throw_photo' }
            ]
        },
        'examine_photo': {
            message: 'Na foto, você vê pessoas desconhecidas e uma figura encapuzada ao fundo. O suspense aumenta...',
            choices: [
                { text: 'Investigar o porão', nextNodeId: 'go_basement' },
                { text: 'Trancar as portas', nextNodeId: 'lock_doors' }
            ]
        },
        'throw_photo': {
            message: 'Você joga a foto fora, mas sente que está sendo observado(a). O que faz?',
            choices: [
                { text: 'Olhar pela janela', nextNodeId: 'look_window' },
                { text: 'Se esconder', nextNodeId: 'hide_room' }
            ]
        },
        'look_window': {
            message: 'Pela janela, vê uma silhueta parada na chuva. Ela desaparece quando você pisca. O mistério continua...',
            choices: [
                { text: 'Recomeçar história', nextNodeId: 'start' }
            ]
        },
        'escape_house': {
            message: 'Você foge da casa e encontra seu amigo chegando. Juntos, decidem nunca mais voltar. Final alternativo: fuga bem-sucedida!',
            choices: [
                { text: 'Recomeçar história', nextNodeId: 'start' }
            ]
        },
        'ask_who': {
            message: 'A voz apenas ri e desliga. Você sente um calafrio. O que faz?',
            choices: [
                { text: 'Investigar o porão', nextNodeId: 'go_basement' },
                { text: 'Trancar as portas', nextNodeId: 'lock_doors' }
            ]
        },
        'go_basement': {
            message: 'Você desce as escadas devagar, cada degrau rangendo sob seus pés. No porão, a luz pisca. Você vê uma sombra se movendo. O que faz?',
            choices: [
                { text: 'Acender a luz', nextNodeId: 'turn_on_light' },
                { text: 'Chamar por alguém', nextNodeId: 'call_someone' },
                { text: 'Voltar correndo', nextNodeId: 'run_upstairs' },
                { text: 'Explorar o porão no escuro', nextNodeId: 'explore_dark' }
            ]
        },
        'explore_dark': {
            message: 'No escuro, você tropeça em algo e encontra uma caixa misteriosa. O que faz?',
            choices: [
                { text: 'Abrir a caixa', nextNodeId: 'open_box' },
                { text: 'Deixar a caixa e sair', nextNodeId: 'run_upstairs' }
            ]
        },
        'open_box': {
            message: 'Dentro da caixa, há uma chave antiga e um bilhete: "O segredo está atrás da estante".',
            choices: [
                { text: 'Procurar a estante', nextNodeId: 'investigate_more' },
                { text: 'Ignorar o bilhete', nextNodeId: 'run_upstairs' }
            ]
        },
        'lock_doors': {
            message: 'Você tranca todas as portas e janelas. O barulho para, mas logo ouve passos no corredor. O que faz?',
            choices: [
                { text: 'Se esconder no quarto', nextNodeId: 'hide_room' },
                { text: 'Olhar pelo olho mágico', nextNodeId: 'peek_door' }
            ]
        },
        'call_friend': {
            message: 'Seu amigo atende e promete vir até sua casa. Enquanto espera, o barulho aumenta. O que faz?',
            choices: [
                { text: 'Esperar no sofá', nextNodeId: 'wait_sofa' },
                { text: 'Pegar um objeto para se proteger', nextNodeId: 'grab_object' }
            ]
        },
        'turn_on_light': {
            message: 'A luz revela apenas caixas e móveis velhos. Mas há uma porta secreta entreaberta. O que faz?',
            choices: [
                { text: 'Abrir a porta', nextNodeId: 'open_secret_door' },
                { text: 'Sair do porão', nextNodeId: 'run_upstairs' }
            ]
        },
        'call_someone': {
            message: 'Sua voz ecoa, mas ninguém responde. A sombra se aproxima. O que faz?',
            choices: [
                { text: 'Enfrentar a sombra', nextNodeId: 'face_shadow' },
                { text: 'Fugir', nextNodeId: 'run_upstairs' }
            ]
        },
        'run_upstairs': {
            message: 'Você corre escada acima e se tranca no quarto. O barulho para. Você sobreviveu... por enquanto.',
            choices: [
                { text: 'Recomeçar história', nextNodeId: 'start' }
            ]
        },
        'hide_room': {
            message: 'Você se esconde no armário. Os passos se aproximam, mas passam direto. Você escapa do perigo... desta vez.',
            choices: [
                { text: 'Recomeçar história', nextNodeId: 'start' }
            ]
        },
        'peek_door': {
            message: 'Pelo olho mágico, você vê uma figura encapuzada parada na porta. Ela desaparece misteriosamente. O suspense continua...',
            choices: [
                { text: 'Recomeçar história', nextNodeId: 'start' }
            ]
        },
        'wait_sofa': {
            message: 'Você espera no sofá, ouvindo cada som. Seu amigo chega e juntos investigam, mas não encontram nada. O mistério permanece.',
            choices: [
                { text: 'Recomeçar história', nextNodeId: 'start' }
            ]
        },
        'grab_object': {
            message: 'Você pega um abajur para se proteger. O barulho cessa. Talvez tenha sido só o vento... ou não.',
            choices: [
                { text: 'Recomeçar história', nextNodeId: 'start' }
            ]
        },
        'open_secret_door': {
            message: 'Atrás da porta secreta, há uma escada que leva a um cômodo oculto. Lá, você encontra um diário antigo com segredos sombrios.',
            choices: [
                { text: 'Ler o diário', nextNodeId: 'read_diary' },
                { text: 'Sair imediatamente', nextNodeId: 'run_upstairs' }
            ]
        },
        'face_shadow': {
            message: 'Você enfrenta a sombra, que se revela apenas um casaco pendurado. O medo era só imaginação... ou não?',
            choices: [
                { text: 'Recomeçar história', nextNodeId: 'start' }
            ]
        },
        'read_diary': {
            message: 'O diário revela que a casa guarda mistérios há décadas. Você decide investigar mais ou sair?',
            choices: [
                { text: 'Investigar mais', nextNodeId: 'investigate_more' },
                { text: 'Sair da casa', nextNodeId: 'run_upstairs' }
            ]
        },
        'investigate_more': {
            message: 'Você encontra uma passagem secreta atrás de uma estante. O suspense aumenta... O que fará?',
            choices: [
                { text: 'Entrar na passagem', nextNodeId: 'enter_passage' },
                { text: 'Voltar', nextNodeId: 'run_upstairs' }
            ]
        },
        'enter_passage': {
            message: 'Dentro da passagem, você descobre um antigo esconderijo. O mistério da casa finalmente é revelado. Parabéns, você sobreviveu à história de suspense!',
            choices: [
                { text: 'Recomeçar história', nextNodeId: 'start' }
            ]
        }
    };

    let currentNodeId = 'start'; // Start with the 'start' node

    // --- Helper Functions ---

    /**
     * Displays a message box with a given message.
     * @param {string} message - The message to display.
     */
    function showMessage(message) {
        messageText.textContent = message;
        messageBox.style.display = 'flex';
    }

    /**
     * Hides the message box.
     */
    function hideMessage() {
        messageBox.style.display = 'none';
    }

    /**
     * Adds a message to the conversation display.
     * @param {string} text - The message text.
     * @param {string} sender - 'bot' or 'user'.
     */
    function addMessageToDisplay(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        messageDiv.textContent = text;
        conversationDisplay.appendChild(messageDiv);
        // Scroll to the bottom to show the latest message
        conversationDisplay.scrollTop = conversationDisplay.scrollHeight;
    }

    /**
     * Displays the current conversation node (message and choices).
     * @param {string} nodeId - The ID of the node to display.
     */
    function displayNode(nodeId) {
        const node = conversationNodes[nodeId];
        if (!node) {
            addMessageToDisplay('Erro: Nó de conversa não encontrado.', 'bot');
            choicesArea.innerHTML = ''; // Clear choices
            return;
        }

        addMessageToDisplay(node.message, 'bot');
        choicesArea.innerHTML = ''; // Clear previous choices

        node.choices.forEach(choice => {
            const button = document.createElement('button');
            button.classList.add('choice-button');
            button.textContent = choice.text;
            button.addEventListener('click', () => handleChoice(choice.text, choice.nextNodeId));
            choicesArea.appendChild(button);
        });
    }

    /**
     * Handles a user's choice, adds it to display, and moves to the next node.
     * @param {string} choiceText - The text of the choice made by the user.
     * @param {string} nextNodeId - The ID of the next conversation node.
     */
    function handleChoice(choiceText, nextNodeId) {
        addMessageToDisplay(choiceText, 'user'); // Display user's choice
        currentNodeId = nextNodeId; // Update current node
        displayNode(currentNodeId); // Display the next node
    }

    /**
     * Restarts the conversation from the beginning.
     */
    function restartConversation() {
        if (confirm('Tem certeza que deseja reiniciar a conversa?')) {
            conversationDisplay.innerHTML = ''; // Clear all messages
            addMessageToDisplay('Bem-vindo(a) ao simulador de conversa!', 'bot'); // Initial message
            currentNodeId = 'start'; // Reset to start node
            displayNode(currentNodeId); // Display the start node
        }
    }

    // --- Event Listeners ---
    restartButton.addEventListener('click', restartConversation);
    closeMessageBtn.addEventListener('click', hideMessage);
    messageBox.addEventListener('click', (e) => {
        if (e.target === messageBox) {
            hideMessage();
        }
    });

    // --- Initialization ---
    displayNode(currentNodeId); // Start the conversation
});
