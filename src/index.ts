import axios from "axios";

interface Agent {
    uuid: string;
    displayName: string;
   // description: string;
   // developerName: string;
   // isPlayableCharacter: boolean;
    role: {
        displayName: string;
    };
    abilities: Ability[];
}

interface Ability {
    slot: string;
    displayName: string;
    description: string;
}

interface ApiResponse {
    status: number;
    data: Agent[];
}

async function fetch() {
    try {
        const url = "https://valorant-api.com/v1/agents?isPlayableCharacter=true";
        const response = await axios.get<ApiResponse>(url);
        const agents: Agent[] = response.data.data;

        console.log("\n--------------------------");
        const jett = agents.find(agent => agent.displayName === "Jett");
        if (jett) {
            const thirdAbility = jett.abilities[2];
            console.log("Jett, terceira habilidade ", thirdAbility.displayName);
        } 

        console.log("\n---------");

        const duelists = agents.filter(agent => agent.role.displayName === "Duelist");
        console.log("Contagem de agentes", duelists.length);

        console.log("\n---------");
        
        console.log("Lista agentes:");
        agents.forEach(agent => {
            console.log("-", agent.displayName);
        });

        console.log("\n---------");
        console.log("Agente e habilidade ultimate:");
        agents.forEach(agent => {
            const ultimateAbility = agent.abilities.find(ability => ability.slot === "Ultimate");
            if (ultimateAbility) {
                console.log("-" , agent.displayName, ":", ultimateAbility.displayName);
            }
        });
        
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error("Erro ao buscar dados:", error.message);
        } else {
            console.error("Erro inesperado:", error);
        }
    }
}

fetch();