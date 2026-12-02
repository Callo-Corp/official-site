import { LEGAL_EMAIL, PRIVACY_EMAIL } from "@/constants";

import type { LegalContent } from "./types";

export default {
  terms: {
    intro:
      "Estes Termos de Uso e Responsabilidade regulam o acesso e o uso do app, do site e dos serviços da Callo. Leia com atenção: eles definem o que a Callo faz, o que a Callo não faz e quem é responsável pelo quê.",
    before: [
      {
        heading: "Aceite destes termos",
        paragraphs: [
          "Ao criar uma conta, acessar ou usar a Callo, você declara que leu, entendeu e aceitou estes termos e a Política de Privacidade do seu tipo de conta. Se não concordar, não use a Callo.",
          "O aceite é feito eletronicamente e tem o mesmo efeito jurídico de um documento assinado.",
        ],
      },
      {
        heading: "O que a Callo é e o que a Callo não é",
        paragraphs: [
          "A Callo é uma plataforma de tecnologia que conecta clientes a parceiros independentes: motoristas, restaurantes e profissionais de serviços. A Callo fornece o software, a intermediação, o fluxo de pagamento e as ferramentas de suporte.",
          "A Callo não é empresa de transporte, restaurante ou prestadora de serviços. A Callo não dirige veículos, não prepara comida e não executa serviços. Cada corrida, pedido ou serviço é prestado diretamente pelo parceiro independente, que é o único responsável por ele.",
          "Não existe vínculo empregatício, societário, de representação, franquia ou exclusividade entre a Callo e qualquer parceiro. Parceiros atuam em nome próprio, por sua conta e risco e com total autonomia sobre quando, onde e se vão trabalhar.",
        ],
      },
      {
        heading: "Conta e requisitos",
        paragraphs: [
          "Você precisa ter pelo menos 18 anos e plena capacidade civil para criar uma conta.",
          "Você deve fornecer informações verdadeiras, completas e atualizadas e manter suas credenciais de acesso em sigilo. Você é responsável por toda atividade realizada na sua conta.",
          "Cada pessoa pode ter apenas uma conta por tipo de conta. Contas são pessoais e não podem ser transferidas, vendidas ou compartilhadas.",
        ],
      },
    ],
    byAudience: {
      customer: [
        {
          heading: "Pedidos e preços",
          paragraphs: [
            "Antes de você confirmar um pedido, a Callo mostra um preço estimado. O valor final pode mudar por alteração de rota, paradas adicionais, tempo de espera, pedágios ou outros fatores mostrados no app.",
            "As taxas de serviço da plataforma aparecem no app antes da confirmação.",
          ],
        },
        {
          heading: "Pagamentos, cancelamentos e valores pendentes",
          paragraphs: [
            "Pagamentos com cartão e Pix são processados pela Stripe, nossa provedora de pagamentos. Pagamentos em dinheiro são feitos diretamente ao parceiro.",
            "Cancelar depois que um parceiro aceitou, ou não comparecer depois que o motorista chegou e esperou o tempo mostrado no app, pode gerar taxas de cancelamento ou de não comparecimento.",
            "Qualquer valor pendente, como uma taxa não paga, precisa ser quitado antes de você fazer novos pedidos.",
          ],
        },
        {
          heading: "Sua conduta",
          paragraphs: [
            "Trate os parceiros com respeito, siga as regras de segurança, como usar o cinto, e não transporte itens ilegais nem peça que parceiros descumpram a lei.",
            "Você é responsável por qualquer dano que causar ao veículo, ao parceiro ou a terceiros, incluindo custos de limpeza.",
            "A Callo não se responsabiliza por objetos esquecidos em veículos ou em locais de serviço, mas ajudará a colocar você em contato com o parceiro quando possível.",
          ],
        },
        {
          heading: "Responsabilidade dos parceiros",
          paragraphs: [
            "Corridas, comida e serviços são prestados por parceiros independentes. A Callo não garante a qualidade, a pontualidade, a adequação ou o resultado do que os parceiros entregam.",
            "Restaurantes respondem pela qualidade, higiene, ingredientes e informações sobre alérgenos de seus alimentos. Profissionais respondem pela execução técnica e pela garantia de seus serviços.",
            "Estes termos não afastam nenhum direito seu previsto no Código de Defesa do Consumidor (Lei 8.078/1990) que não possa ser legalmente renunciado.",
          ],
        },
      ],
      driver: [
        {
          heading: "Requisitos para dirigir",
          paragraphs: [
            "Você deve ter Carteira Nacional de Habilitação (CNH) válida, na categoria adequada e com a observação de que exerce atividade remunerada (EAR), e mantê-la válida enquanto usar a Callo.",
            "Seu veículo deve estar registrado e licenciado (CRLV), em boas condições mecânicas, de segurança e de limpeza, e atender a todas as exigências da legislação federal (incluindo as Leis 12.587/2012 e 13.640/2018) e do município onde você atua.",
            "Todos os documentos enviados devem ser verdadeiros e atuais. A análise de documentos pela Callo é apenas uma etapa interna de acesso à plataforma e não transfere à Callo nenhuma responsabilidade pela sua habilitação, pelo seu veículo ou pela sua direção.",
          ],
        },
        {
          heading: "Atividade independente",
          paragraphs: [
            "Você é um profissional autônomo. Você decide se e quando ficar online, quais ofertas aceitar e quais recusar. Não há subordinação, jornada, salário, horas mínimas ou exclusividade.",
            "Você arca com todos os custos da sua atividade, incluindo combustível, manutenção, financiamento ou aluguel do veículo, celular, internet móvel, seguros, tributos e contribuições previdenciárias.",
          ],
        },
        {
          heading: "Acidentes e danos: responsabilidade exclusiva sua",
          paragraphs: [
            "Você é o único e exclusivo responsável pela condução e operação do seu veículo. A Callo não é proprietária, não opera, não mantém, não inspeciona e não controla seu veículo, e não está presente durante a corrida.",
            "Qualquer acidente, colisão, lesão, morte, dano material ou dano moral envolvendo seu veículo, causado a passageiros, pedestres, outros motoristas, outros veículos, patrimônio público ou privado ou a qualquer terceiro, é de sua exclusiva responsabilidade, aconteça durante uma corrida, a caminho de um embarque ou em qualquer outro momento.",
            "Na máxima extensão permitida pela lei, a Callo não responde, solidária, subsidiariamente ou de qualquer outra forma, por esses eventos. Se a Callo for processada, cobrada ou responsabilizada por conduta sua, você deverá ressarcir a Callo integralmente, conforme a seção de Indenização.",
            "Multas de trânsito, pontos na CNH, apreensão, remoção do veículo, pedágios, estacionamento e qualquer infração ao Código de Trânsito Brasileiro (Lei 9.503/1997) são de sua responsabilidade.",
          ],
        },
        {
          heading: "Seguros",
          paragraphs: [
            "Você deve manter todos os seguros exigidos por lei para seu veículo e sua atividade. Recomendamos fortemente seguro de acidentes pessoais de passageiros (APP) e de responsabilidade civil facultativa (RCF).",
            "A Callo não fornece seguro de nenhum tipo, salvo oferta expressa e por escrito, e a falta de seguro não transfere nenhuma responsabilidade à Callo.",
          ],
        },
        {
          heading: "Segurança e conduta",
          paragraphs: [
            "Nunca dirija sob efeito de álcool ou drogas, com cansaço excessivo ou manuseando o celular de forma proibida por lei. Respeite os limites de velocidade e as regras de trânsito o tempo todo.",
            "Não transporte passageiros ou itens além do que foi pedido, não porte armas e nunca discrimine ninguém.",
            "Ações da corrida, como chegada, início e não comparecimento, são conferidas com a sua localização real. Falsificar ou simular a localização é fraude e leva à suspensão imediata.",
          ],
        },
        {
          heading: "Ganhos, comissão e repasses",
          paragraphs: [
            "Antes de aceitar uma oferta, o app mostra seu ganho líquido estimado, já descontada a comissão da Callo.",
            "Os repasses de corridas pagas com cartão e Pix são feitos pela Stripe Connect. Você precisa concluir a verificação de identidade da Stripe antes de ficar online e receber transferências.",
            "Em corridas em dinheiro, você recebe o valor total do cliente e passa a dever à Callo a comissão e a taxa de serviço. Esses valores são descontados dos seus próximos repasses. Enquanto seu saldo devedor estiver acima do limite mostrado no app, você não receberá ofertas em dinheiro. Você também pode quitar o saldo pelo app.",
          ],
        },
        {
          heading: "Quando os repasses caem",
          paragraphs: [
            "Corridas com cartão e Pix: depois que a corrida é concluída e o pagamento do cliente é confirmado, sua parte é transferida automaticamente para sua conta Stripe, normalmente em poucos minutos. Se uma transferência falhar, ela é tentada novamente de forma automática.",
            "Da sua conta Stripe para o seu banco: o saldo é pago conforme o calendário de repasses da Stripe para a sua conta. Os valores podem levar alguns dias para ficar disponíveis, dependendo da forma de pagamento, e o banco costuma creditar o repasse de 1 a 2 dias úteis após o envio. Fins de semana e feriados bancários podem aumentar esse prazo.",
            "Corridas em dinheiro: você recebe o dinheiro do cliente no fim da corrida, então não há repasse. Apenas a comissão devida é registrada e descontada dos seus próximos repasses.",
            "Um repasse pode ser atrasado ou retido enquanto a verificação de identidade estiver pendente, enquanto houver saldo devedor a descontar, ou em caso de reembolsos, contestações ou suspeita de fraude relacionados à corrida.",
            "A tela de ganhos mostra a situação de cada valor: pendente, pago, transferido ou reembolsado. A Callo não se responsabiliza por atrasos causados pela Stripe, por bancos ou por dados bancários incorretos informados por você.",
          ],
          references: [
            {
              label: "Stripe: prazos de repasse",
              href: "https://docs.stripe.com/payouts?locale=pt-BR",
            },
            {
              label: "Contrato de Conta Conectada da Stripe",
              href: "https://stripe.com/br/legal/connect-account",
            },
          ],
        },
        {
          heading: "Tributos",
          paragraphs: [
            "Você é o único responsável por declarar sua renda e pagar todos os tributos e contribuições decorrentes da sua atividade.",
          ],
        },
      ],
      fooder: [
        {
          heading: "Requisitos para restaurantes",
          paragraphs: [
            "Você pode atuar com CPF ou CNPJ e deve ter todas as licenças, alvarás e autorizações sanitárias exigidas para preparar e vender alimentos onde atua.",
          ],
        },
        {
          heading: "Responsabilidade pelos alimentos",
          paragraphs: [
            "Você é o único responsável pela qualidade, segurança, higiene, preparo, armazenamento, ingredientes, informações sobre alérgenos e embalagem de tudo o que vende, e pela exatidão do seu cardápio, fotos e preços.",
            "Qualquer doença, reação alérgica, lesão ou dano causado pelos seus produtos é de sua exclusiva responsabilidade, e você deve responder diretamente aos clientes e às autoridades por isso.",
            "Os pedidos devem ser embalados de forma fechada, lacrada e adequada ao transporte. Quando a entrega for feita por um motorista, o motorista responde pelo transporte.",
          ],
        },
        {
          heading: "Taxas, repasses e notas fiscais",
          paragraphs: [
            "A Callo cobra uma comissão sobre cada pedido, informada nos termos de parceiro no app. Os repasses são feitos pela Stripe Connect após a verificação de identidade.",
            "Você é responsável por emitir notas fiscais aos clientes e por todos os tributos sobre suas vendas.",
          ],
        },
        {
          heading: "Quando os repasses caem",
          paragraphs: [
            "Depois que o pedido é concluído e o pagamento do cliente é confirmado, sua parte é transferida automaticamente para sua conta Stripe, normalmente em poucos minutos.",
            "Da sua conta Stripe para o seu banco, o saldo é pago conforme o calendário de repasses da Stripe para a sua conta. Os valores podem levar alguns dias para ficar disponíveis, dependendo da forma de pagamento, e o banco costuma creditar o repasse de 1 a 2 dias úteis após o envio. Fins de semana e feriados bancários podem aumentar esse prazo.",
            "Um repasse pode ser atrasado ou retido enquanto a verificação de identidade estiver pendente, ou em caso de reembolsos, contestações ou suspeita de fraude. A Callo não se responsabiliza por atrasos causados pela Stripe, por bancos ou por dados bancários incorretos informados por você.",
          ],
          references: [
            {
              label: "Stripe: prazos de repasse",
              href: "https://docs.stripe.com/payouts?locale=pt-BR",
            },
            {
              label: "Contrato de Conta Conectada da Stripe",
              href: "https://stripe.com/br/legal/connect-account",
            },
          ],
        },
      ],
      servicer: [
        {
          heading: "Requisitos para profissionais",
          paragraphs: [
            "Você deve ter as qualificações, registros e certificações exigidos para os serviços que oferece, como o treinamento de segurança exigido para trabalhos em eletricidade, além de ferramentas e equipamentos de proteção próprios.",
          ],
        },
        {
          heading: "Responsabilidade pelos serviços",
          paragraphs: [
            "Você é o único responsável pela execução técnica, pela segurança e pelo resultado dos seus serviços, pelos materiais que usa e pela garantia devida ao cliente.",
            "Qualquer dano causado ao patrimônio do cliente, a terceiros ou a você e seus ajudantes durante um serviço, incluindo acidentes de trabalho, é de sua exclusiva responsabilidade. A Callo não está presente no local do serviço e não supervisiona seu trabalho.",
          ],
        },
        {
          heading: "Preços, repasses e tributos",
          paragraphs: [
            "Os repasses são feitos pela Stripe Connect após a verificação de identidade, com a comissão da Callo descontada conforme mostrado no app.",
            "Você é responsável por emitir documentos fiscais e pagar todos os tributos sobre seus serviços.",
            "Quando o deslocamento até o serviço envolver um motorista da Callo, os termos do motorista se aplicam a essa viagem.",
          ],
        },
        {
          heading: "Quando os repasses caem",
          paragraphs: [
            "Depois que o serviço é concluído e o pagamento do cliente é confirmado, sua parte é transferida automaticamente para sua conta Stripe, normalmente em poucos minutos.",
            "Da sua conta Stripe para o seu banco, o saldo é pago conforme o calendário de repasses da Stripe para a sua conta. Os valores podem levar alguns dias para ficar disponíveis, dependendo da forma de pagamento, e o banco costuma creditar o repasse de 1 a 2 dias úteis após o envio. Fins de semana e feriados bancários podem aumentar esse prazo.",
            "Um repasse pode ser atrasado ou retido enquanto a verificação de identidade estiver pendente, ou em caso de reembolsos, contestações ou suspeita de fraude. A Callo não se responsabiliza por atrasos causados pela Stripe, por bancos ou por dados bancários incorretos informados por você.",
          ],
          references: [
            {
              label: "Stripe: prazos de repasse",
              href: "https://docs.stripe.com/payouts?locale=pt-BR",
            },
            {
              label: "Contrato de Conta Conectada da Stripe",
              href: "https://stripe.com/br/legal/connect-account",
            },
          ],
        },
      ],
    },
    after: [
      {
        heading: "Condutas proibidas",
        paragraphs: [
          "Você não pode usar a Callo para cometer fraudes, fornecer informações falsas, assediar, ameaçar ou discriminar qualquer pessoa, realizar atividades ilegais, combinar pagamentos fora do app para evitar taxas, criar várias contas ou copiar, descompilar ou interferir na plataforma.",
        ],
      },
      {
        heading: "Avaliações",
        paragraphs: [
          "Clientes e parceiros se avaliam após cada pedido. As avaliações devem ser honestas. Avaliações baixas de forma recorrente podem limitar o acesso à plataforma.",
        ],
      },
      {
        heading: "Suspensão e encerramento",
        paragraphs: [
          "A Callo pode suspender ou desativar uma conta, temporária ou definitivamente, em caso de descumprimento destes termos, risco à segurança de qualquer pessoa, suspeita de fraude, valores não pagos, documentos inválidos ou ordem legal ou judicial.",
          "Você pode encerrar sua conta a qualquer momento. Valores devidos antes do encerramento continuam exigíveis.",
        ],
      },
      {
        heading: "Limitação de responsabilidade",
        paragraphs: [
          "A Callo é oferecida conforme disponível. A Callo não garante que a plataforma funcionará sem interrupções ou erros, nem que sempre haverá um parceiro ou pedido disponível.",
          "Na máxima extensão permitida pela lei, a Callo não responde por atos ou omissões de clientes, parceiros ou terceiros; por danos indiretos, lucros cessantes ou perda de oportunidade; nem por falhas causadas por provedores de internet, GPS, aparelhos celulares, provedores de pagamento ou outros serviços fora do controle da Callo.",
          "Quando a responsabilidade da Callo não puder ser excluída, ela fica limitada ao valor pago à Callo em taxas pelo pedido específico que deu origem à reclamação.",
        ],
      },
      {
        heading: "Indenização",
        paragraphs: [
          "Você concorda em defender, indenizar e isentar a Callo, seus parceiros, administradores e funcionários de qualquer reclamação, ação judicial, multa, reclamação trabalhista, prejuízo, custo ou honorários advocatícios decorrentes do seu uso da Callo, do descumprimento destes termos ou da lei, ou de qualquer dano que você cause a outra pessoa.",
        ],
      },
      {
        heading: "Propriedade intelectual",
        paragraphs: [
          "O nome, a marca, o app, o site e todo o conteúdo da Callo pertencem à Callo. Você recebe uma licença pessoal, revogável e intransferível para usar o app apenas para sua finalidade.",
        ],
      },
      {
        heading: "Alterações destes termos",
        paragraphs: [
          "Podemos atualizar estes termos. Mudanças relevantes serão comunicadas no app ou por e-mail antes de entrarem em vigor. Continuar usando a Callo depois disso significa que você aceita a nova versão.",
        ],
      },
      {
        heading: "Lei aplicável e foro",
        paragraphs: [
          "Estes termos são regidos pelas leis da República Federativa do Brasil. Conflitos serão resolvidos no foro da comarca da sede da Callo, exceto quando a lei garantir ao consumidor o direito de propor a ação no seu domicílio.",
        ],
      },
      {
        heading: "Contato",
        paragraphs: [`Dúvidas sobre estes termos: ${LEGAL_EMAIL}.`],
      },
    ],
  },
  privacy: {
    intro:
      "Esta Política de Privacidade explica quais dados pessoais a Callo coleta, por quê, com quem são compartilhados e como você pode exercer seus direitos previstos na Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).",
    before: [
      {
        heading: "Quem é responsável pelos seus dados",
        paragraphs: [
          `A Callo é a controladora dos dados pessoais tratados pelo app e pelo site. Você pode falar com nosso encarregado de dados em ${PRIVACY_EMAIL}.`,
        ],
      },
      {
        heading: "Dados que coletamos de todas as contas",
        paragraphs: [
          "Identificação e contato: nome, e-mail, telefone e foto de perfil.",
          "Login: dados compartilhados pelo provedor de login que você escolher, como Google ou Apple, limitados ao necessário para identificar você.",
          "Aparelho e uso: modelo do aparelho, sistema operacional, endereço IP, token de notificação, versão do app, registros de acesso e como você usa o app.",
          "Suporte: mensagens, motivos de cancelamento e relatos de incidentes que você nos envia.",
        ],
      },
    ],
    byAudience: {
      customer: [
        {
          heading: "Dados específicos de clientes",
          paragraphs: [
            "Localização: endereços de embarque e destino e, enquanto um pedido estiver ativo, sua localização para apoiar o embarque.",
            "Pedidos: histórico de corridas, pedidos e serviços, preços e avaliações feitas e recebidas.",
            "Pagamentos: dados de cartão e Pix são coletados e armazenados pela Stripe. A Callo recebe apenas o necessário, como bandeira, últimos dígitos e status do pagamento, além de valores pendentes.",
          ],
          references: [
            {
              label: "Política de Privacidade da Stripe",
              href: "https://stripe.com/br/privacy",
            },
          ],
        },
      ],
      driver: [
        {
          heading: "Dados específicos de motoristas",
          paragraphs: [
            "Documentos: CNH, CPF, foto de perfil, documento do veículo (CRLV), placa, modelo e cor, e o status da análise.",
            "Localização: enquanto você está online e durante as corridas, o app coleta sua localização precisa, inclusive em segundo plano, para enviar ofertas, mostrar sua posição ao cliente, calcular distâncias e verificar as ações da corrida. Também registramos se o aparelho informa uma localização simulada.",
            "Repasses: dados de identidade e bancários para repasses são coletados diretamente pela Stripe Connect. A Callo recebe o status da verificação e as informações dos repasses.",
            "Atividade: corridas, ofertas aceitas e recusadas, ganhos, saldos devidos de corridas em dinheiro, avaliações e relatos.",
          ],
          references: [
            {
              label: "Política de Privacidade da Stripe",
              href: "https://stripe.com/br/privacy",
            },
          ],
        },
      ],
      fooder: [
        {
          heading: "Dados específicos de restaurantes",
          paragraphs: [
            "Estabelecimento: CPF ou CNPJ, nome do estabelecimento, endereço, horário de funcionamento, cardápio e preços, e dados do responsável.",
            "Repasses: dados de identidade e bancários são coletados pela Stripe Connect. A Callo recebe o status da verificação e as informações dos repasses.",
            "Atividade: pedidos, avaliações e relatos.",
          ],
          references: [
            {
              label: "Política de Privacidade da Stripe",
              href: "https://stripe.com/br/privacy",
            },
          ],
        },
      ],
      servicer: [
        {
          heading: "Dados específicos de profissionais",
          paragraphs: [
            "Profissional: CPF ou CNPJ, serviços oferecidos, qualificações e certificações, e área de atendimento.",
            "Localização: sua localização durante o deslocamento e a execução de um serviço aceito.",
            "Repasses: dados de identidade e bancários são coletados pela Stripe Connect. A Callo recebe o status da verificação e as informações dos repasses.",
            "Atividade: serviços, avaliações e relatos.",
          ],
          references: [
            {
              label: "Política de Privacidade da Stripe",
              href: "https://stripe.com/br/privacy",
            },
          ],
        },
      ],
    },
    after: [
      {
        heading: "Como usamos seus dados",
        paragraphs: [
          "Para criar e gerenciar sua conta; conectar clientes e parceiros; calcular preços, taxas e ganhos; processar pagamentos e repasses; prestar suporte; prevenir fraudes e proteger a segurança dos usuários; cumprir obrigações legais; e melhorar o app.",
        ],
      },
      {
        heading: "Bases legais",
        paragraphs: [
          "Tratamos dados para executar o contrato com você, cumprir obrigações legais e regulatórias, exercer direitos em processos, prevenir fraudes e garantir a segurança, com base em nosso legítimo interesse e, quando exigido, com o seu consentimento, que pode ser revogado a qualquer momento.",
        ],
      },
      {
        heading: "Compartilhamento",
        paragraphs: [
          "Com a outra parte do pedido, apenas o necessário: por exemplo, nome, foto, avaliação, veículo e localização em tempo real durante o pedido.",
          "Com prestadores que operam em nosso nome, como a Stripe para pagamentos e provedores de nuvem, mapas e notificações.",
          "Com autoridades públicas quando exigido por lei, regulamento ou ordem judicial, e para proteger os direitos e a segurança da Callo e dos usuários.",
          "A Callo não vende dados pessoais.",
        ],
      },
      {
        heading: "Transferência internacional",
        paragraphs: [
          "Alguns prestadores, como a Stripe, podem tratar dados fora do Brasil. Essas transferências seguem as salvaguardas exigidas pela LGPD.",
        ],
      },
      {
        heading: "Retenção",
        paragraphs: [
          "Mantemos os dados enquanto sua conta estiver ativa e pelo tempo necessário para cumprir obrigações legais, como guardar registros de acesso por no mínimo seis meses, conforme o Marco Civil da Internet (Lei 12.965/2014), e para fins fiscais e contábeis.",
          "O histórico detalhado de localização e as sessões expiradas são apagados automaticamente após um período limitado.",
        ],
      },
      {
        heading: "Segurança",
        paragraphs: [
          "Usamos criptografia em trânsito, controle de acesso e acesso restrito a documentos privados, que só revisores autorizados podem ver. Nenhum sistema é totalmente seguro, então mantenha seu aparelho e suas credenciais protegidos.",
        ],
      },
      {
        heading: "Seus direitos",
        paragraphs: [
          "Pela LGPD você pode pedir confirmação do tratamento, acesso, correção, anonimização, bloqueio ou eliminação de dados desnecessários, portabilidade, informações sobre compartilhamento e revogação do consentimento.",
          `Envie seu pedido para ${PRIVACY_EMAIL}. Podemos pedir informações para confirmar sua identidade. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).`,
        ],
      },
      {
        heading: "Crianças e adolescentes",
        paragraphs: [
          "As contas da Callo são para pessoas com 18 anos ou mais. Não coletamos intencionalmente dados de crianças e adolescentes.",
        ],
      },
      {
        heading: "Alterações desta política",
        paragraphs: [
          "Podemos atualizar esta política. Mudanças relevantes serão comunicadas no app ou por e-mail.",
        ],
      },
    ],
  },
} satisfies LegalContent;
