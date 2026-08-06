import { useState } from "react";
import "./App.css";

function App() {
  const [currentScreen, setCurrentScreen] = useState(() => {
    const user = localStorage.getItem("miceliumUser");
    return user ? "dashboard" : "welcome";
  });

  const [name, setName] = useState("");
  const [water, setWater] = useState("");
  const [sleep, setSleep] = useState("");
  const [workout, setWorkout] = useState(false);
  const [meal, setMeal] = useState("");
  const [routine, setRoutine] = useState("");

  const [todayRecord, setTodayRecord] = useState(() => {
    try {
      const savedRecord = localStorage.getItem("miceliumToday");

      return savedRecord ? JSON.parse(savedRecord) : null;
    } catch (error) {
      console.error("Erro ao carregar registro:", error);
      return null;
    }
  });

  function handleLogin(event) {
    event.preventDefault();

    const userName = name.trim() || "Usuária";

    localStorage.setItem("miceliumUser", userName);
    setCurrentScreen("dashboard");
  }

  function handleSaveRecord(event) {
    event.preventDefault();

    const todayData = {
      water,
      sleep,
      workout,
      meal,
      routine,
    };

    try {
      localStorage.setItem(
        "miceliumToday",
        JSON.stringify(todayData)
      );

      setTodayRecord(todayData);
      setCurrentScreen("dashboard");
    } catch (error) {
      console.error("Erro ao salvar registro:", error);
      alert("Não foi possível salvar o registro.");
    }
  }

  function openRecordsScreen() {
    if (todayRecord) {
      setWater(todayRecord.water || "");
      setSleep(todayRecord.sleep || "");
      setWorkout(Boolean(todayRecord.workout));
      setMeal(todayRecord.meal || "");
      setRoutine(todayRecord.routine || "");
    }

    setCurrentScreen("records");
  }

  function handleLogout() {
    localStorage.removeItem("miceliumUser");
    setName("");
    setCurrentScreen("welcome");
  }

  const completedFields = todayRecord
    ? [
        Number(todayRecord.water) > 0,
        Number(todayRecord.sleep) > 0,
        String(todayRecord.meal || "").trim() !== "",
        String(todayRecord.routine || "").trim() !== "",
        Boolean(todayRecord.workout),
      ].filter(Boolean).length
    : 0;

  const progress = Math.round((completedFields / 5) * 100);

  return (
    <main className="app-container">
      <section className="mobile-screen">
        {currentScreen === "welcome" && (
          <div className="welcome-page">
            <div className="brand-symbol">
              <span>✦</span>
            </div>

            <div className="welcome-content">
              <p className="welcome-label">
                SISTEMA DE ACOMPANHAMENTO
              </p>

              <h1 translate="no">MICELIUM</h1>

              <p className="welcome-subtitle">
                SISTEMA DE CLAREZA
              </p>

              <button
                className="primary-button"
                type="button"
                onClick={() => setCurrentScreen("login")}
              >
                ENTRAR NO SISTEMA
              </button>
            </div>

            <p className="welcome-footer">
              Transforme seus dados em clareza.
            </p>
          </div>
        )}

        {currentScreen === "login" && (
          <div className="login-page">
            <button
              className="back-button"
              type="button"
              onClick={() => setCurrentScreen("welcome")}
              aria-label="Voltar"
            >
              ←
            </button>

            <div className="login-header">
              <div className="small-symbol">✦</div>

              <p className="section-label">
                ACESSO AO SISTEMA
              </p>

              <h2>Bem-vinda</h2>

              <p className="login-description">
                Entre para acompanhar sua rotina, seus registros e sua evolução.
              </p>
            </div>

            <form
              className="login-form"
              onSubmit={handleLogin}
            >
              <div className="input-group">
                <label htmlFor="name">Nome</label>

                <input
                  id="name"
                  type="text"
                  placeholder="Como podemos chamar você?"
                  value={name}
                  onChange={(event) =>
                    setName(event.target.value)
                  }
                />
              </div>

              <div className="input-group">
                <label htmlFor="password">Senha</label>

                <input
                  id="password"
                  type="password"
                  placeholder="Digite sua senha"
                />
              </div>

              <button
                className="primary-button"
                type="submit"
              >
                CONTINUAR
              </button>
            </form>

            <button
              className="text-button"
              type="button"
            >
              PRIMEIRO ACESSO
            </button>
          </div>
        )}

        {currentScreen === "dashboard" && (
          <div className="dashboard-page">
            <p className="section-label">
              VISÃO DE HOJE
            </p>

            <h2>
              Olá,{" "}
              {localStorage.getItem("miceliumUser") ||
                "Usuária"}
            </h2>

            <p className="dashboard-description">
              Acompanhe seus registros e sua evolução diária.
            </p>

            <div className="dashboard-card">
              <span>PROGRESSO DO DIA</span>

              <strong>{progress}%</strong>

              <div className="progress-track">
                <div
                  className="progress-value"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {todayRecord ? (
              <div className="saved-record">
                <p className="section-label">
                  REGISTRO SALVO
                </p>

                <div className="record-grid">
                  <div className="record-card">
                    <span>ÁGUA</span>

                    <strong>
                      {todayRecord.water || "0"} L
                    </strong>
                  </div>

                  <div className="record-card">
                    <span>SONO</span>

                    <strong>
                      {todayRecord.sleep || "0"} h
                    </strong>
                  </div>

                  <div className="record-card">
                    <span>TREINO</span>

                    <strong>
                      {todayRecord.workout
                        ? "Realizado"
                        : "Não realizado"}
                    </strong>
                  </div>
                </div>

                <div className="record-details">
                  <div>
                    <span>ALIMENTAÇÃO</span>

                    <p>
                      {todayRecord.meal ||
                        "Nenhuma informação registrada."}
                    </p>
                  </div>

                  <div>
                    <span>ROTINA</span>

                    <p>
                      {todayRecord.routine ||
                        "Nenhuma informação registrada."}
                    </p>
                  </div>
                </div>

                <button
                  className="primary-button"
                  type="button"
                  onClick={openRecordsScreen}
                >
                  EDITAR REGISTRO
                </button>
              </div>
            ) : (
              <div className="empty-state">
                <div className="small-symbol">
                  ✦
                </div>

                <h3>Primeiro registro</h3>

                <p>
                  Adicione informações sobre sua rotina
                  para começar a gerar clareza através dos
                  seus dados.
                </p>

                <button
                  className="primary-button"
                  type="button"
                  onClick={openRecordsScreen}
                >
                  CRIAR REGISTRO
                </button>
              </div>
            )}

            <button
              className="text-button"
              type="button"
              onClick={handleLogout}
            >
              SAIR DO SISTEMA
            </button>
          </div>
        )}
       {currentScreen === "records" && (
          <div className="records-page">
            <button
              className="back-button"
              type="button"
              onClick={() => setCurrentScreen("dashboard")}
              aria-label="Voltar"
            >
              ←
            </button>

            <div className="records-header">
              <p className="section-label">
                REGISTRO DO DIA
              </p>

              <h2>Como foi seu dia?</h2>

              <p>
                Registre as principais informações para acompanhar sua evolução.
              </p>
            </div>

            <form
              className="records-form"
              onSubmit={handleSaveRecord}
            >
              <div className="input-group">
                <label htmlFor="water">
                  Água consumida
                </label>

                <input
                  id="water"
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="Ex.: 2 litros"
                  value={water}
                  onChange={(event) =>
                    setWater(event.target.value)
                  }
                />
              </div>

              <div className="input-group">
                <label htmlFor="sleep">
                  Horas de sono
                </label>

                <input
                  id="sleep"
                  type="number"
                  min="0"
                  max="24"
                  step="0.5"
                  placeholder="Ex.: 7.5 horas"
                  value={sleep}
                  onChange={(event) =>
                    setSleep(event.target.value)
                  }
                />
              </div>

              <div className="input-group">
                <label htmlFor="meal">
                  Alimentação
                </label>

                <textarea
                  id="meal"
                  placeholder="Descreva suas principais refeições"
                  value={meal}
                  onChange={(event) =>
                    setMeal(event.target.value)
                  }
                />
              </div>

              <div className="input-group">
                <label htmlFor="routine">
                  Rotina
                </label>

                <textarea
                  id="routine"
                  placeholder="O que você conseguiu concluir hoje?"
                  value={routine}
                  onChange={(event) =>
                    setRoutine(event.target.value)
                  }
                />
              </div>

              <label className="check-card">
                <input
                  type="checkbox"
                  checked={workout}
                  onChange={(event) =>
                    setWorkout(event.target.checked)
                  }
                />

                <span>
                  <strong>Treino realizado</strong>

                  <small>
                    Marque caso tenha treinado hoje
                  </small>
                </span>
              </label>

              <button
                className="primary-button"
                type="submit"
              >
                SALVAR REGISTRO
              </button>
            </form>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;

        
            
