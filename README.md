# Fila do Refeitorio — Guia de Instalação
**IPIL · Projecto #03 · 2025/2026**

---

## O que precisas instalar

1. **XAMPP** → https://www.apachefriends.org/download.html
2. **Notepad++** → https://notepad-plus-plus.org/downloads/

---

## Passo a passo (faz por esta ordem)

### 1. Instalar o XAMPP
- Descarrega e instala o XAMPP (deixa tudo no padrão: `C:\xampp`)
- Abre o **XAMPP Control Panel**
- Carrega **Start** no **Apache** e no **MySQL**
- Os dois devem ficar verdes

### 2. Colocar os ficheiros do projecto
- Abre a pasta `C:\xampp\htdocs\`
- Cria uma pasta chamada `refeitorio`
- Copia para lá as pastas `frontend` e `backend` e o ficheiro `database.sql`
  A estrutura deve ficar assim:
  ```
  C:\xampp\htdocs\refeitorio\
      frontend\
          index.html
          css\style.css
          js\api.js
          js\app.js
          js\i18n.js
      backend\
          config\database.php
          config\helpers.php
          controllers\auth.php
          controllers\tickets.php
          controllers\users.php
          controllers\reports.php
          gerar_passwords.php
      database.sql
  ```

### 3. Criar a base de dados
- Abre o Edge e vai a: `http://localhost/phpmyadmin`
- Clica em **SQL** (no menu de cima)
- Abre o ficheiro `database.sql` com o Notepad++
- Copia todo o conteúdo e cola na caixa do SQL
- Carrega **Executar**
- Deves ver a base de dados `fila_do_Refeitorio` criada à esquerda

### 4. Criar os utilizadores demo
- No Edge vai a: `http://localhost/refeitorio/backend/gerar_passwords.php`
- Deves ver a mensagem: **"Setup concluído! 3 utilizadores criados."**
- **Apaga este ficheiro depois** (por segurança)

### 5. Abrir o site
- No Edge vai a: `http://localhost/refeitorio/frontend/index.html`
- O site deve aparecer

---

## Contas de acesso

| Email                  | Senha    | Papel              |
|------------------------|----------|--------------------|
| admin@.ao           | admin123 | Administrador      |
| caixa@.ao           | caixa123 | Operador de Caixa  |
| ernesto@.ao       | 123456   | Estudante          |

---

## Estrutura do código

```
backend/
  config/
    database.php   → Ligação ao MySQL
    helpers.php    → Funções auxiliares (auth, respostas JSON)
  controllers/
    auth.php       → Login, Registo, Logout, Recuperação
    tickets.php    → Criar senha, Chamar próximo, Estatísticas
    users.php      → Listar utilizadores
    reports.php    → Relatórios e exportação CSV

frontend/
  css/
    style.css      → Todos os estilos (tema claro/escuro)
  js/
    i18n.js        → Traduções (Português / Inglês)
    api.js         → Chamadas ao backend (fetch)
    app.js         → Lógica da aplicação
  index.html       → Página única (SPA)
```

---

## Funcionalidades implementadas

- Autenticação completa (registo, login, logout, recuperação de senha)
- Base de dados relacional com 4 tabelas (users, tickets, sessions, queue_counters)
- Sistema de fila com prioridade automática (prioritário > especial > normal)
- Menu de comida com 4 categorias (Refeições, Sandes, Sumos, Extras)
- Interface responsiva (funciona no telemóvel)
- Modo claro e modo escuro
- Suporte a dois idiomas (Português e Inglês)
- Exportação de dados em CSV
- Diferentes papéis: Estudante, Funcionário, Operador de Caixa, Administrador
- Permissões por papel (só o caixa/admin pode chamar o próximo)
- Painel com estatísticas em tempo real
- Auto-actualização do painel a cada 15 segundos

---

## Tecnologias usadas

- **Frontend:** HTML5, CSS3, JavaScript puro (sem frameworks)
- **Backend:** PHP puro
- **Base de dados:** MySQL (via XAMPP)
- **Comunicação:** HTTP + JSON (fetch API)
- **Ícones:** Tabler Icons
- **Fontes:** Sora + JetBrains Mono (Google Fonts)
