const sqlite3 = require ("sqlite3")
const {open} = require ("sqlite")


const criarBanco = async () => {
    
    const db = await open ({
        filename: "./database.db",
        driver: sqlite3.Database,

    });


    await db.exec(`

        CREATE TABLE IF NOT EXISTS doacoes (
           id INTEGER PRIMARY KEY AUTOINCREMENT,
           nome TEXT NOT NULL,
           endereco TEXT NOT NULL,
           telefone TEXT NOT NULL,
           roupa TEXT NOT NULL,
           alimento TEXT NOT NULL,
           higiene TEXT NOT NULL,
           agua TEXT NOT NULL,
           data_registro TEXT NOT NULL,                              
           hora_registro TEXT NOT NULL
        )
        
        
        
    `)


    console.log('configuração do banco de dados: informações de retirada de doacoes')


    const confirmacao = await db.get(`SELECT COUNT(*) AS total FROM doacoes`)


    if (confirmacao.total === 0) {
        console.log ('inserindo dados de locais para coleta')
        await db.exec(`
        INSERT INTO doacoes (nome, endereco, telefone, roupa, alimento, higiene, agua, data_registro, hora_registro) VALUES
        
        ('francisca s santos', 'rua das laranjeiras 12', '11978639023', 'sim', 'não', 'sim', 'sim', '13/04/2026', '10:27'),
        ('karine lebron james', 'rua das figueiras 24', '11978134713', 'sim', 'não', 'sim', 'não', '16/02/2026', '19:23'),
        ('fernanda fracisca', 'rua das ameixas 17', '11978697077', 'não', 'sim', 'sim', 'sim', '17/04/2026', '16:20'),
        ('LeBron Raymone James', 'Rua Das Flores 47', '11988637027', 'não', 'sim', 'sim', 'não', '14/03/2026', '13:33'),
        ('Wardell Stephen Curry', 'Rua Das Cerejeiras 27', '11978377097', 'sim', 'sim', 'sim', 'sim', '23/06/2026', '14:50'),
        ('Robyn Rihanna Fenty', 'Rua 25 de Março 31', '11978537117', 'sim', 'sim', 'não', 'não', '12/05/2026', '15:40'),
        ('Mariah Carey', 'Rua Oscar Freire 17', '11978517017', 'sim', 'sim', 'sim', 'não', '10/05/2026', '11:50'),
        ('Michael Joseph Jackson', 'Rua Augusta 23', '11978143717', 'sim', 'não', 'sim', 'não', '20/05/2026', '22:30')
        
        
        `)
        console.log('endereco confirmado para coleta com sucesso')
    } else {
        console.log('endereco para coletas ja cadastrado')
    }




    console.log('INFORMACAO DE DOACOES:')
    const totaldoacoes = await db.all(`SELECT * FROM doacoes`)
    console.log(totaldoacoes)



   
return db;
   

}

module.exports = { criarBanco}


criarBanco()



