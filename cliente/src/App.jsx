import { lazy, Suspense } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import DataApiUptosState from "./contexts/dataApiUptos/dataApiUptosState";

import RoutesState from "./contexts/routes/routesState";

import AuthState from "./contexts/autenticacion/authState";
import GroupStateST from "./contexts/groupST/groupState";
import ProjectStateST from "./contexts/projectST/projectState";
import ProjectDefendingStateST from "./contexts/projectDefendingST/projectDefendingState";
import GroupSCState from "./contexts/groupSC/groupSCState";
import ProjectSCState from "./contexts/projectSC/projectSCState";
import TheOptionsState from "./contexts/theOptions/theOptionsState";
import ReportsState from "./contexts/reports/reportsState";


import OperatorAuthenticationState from './contexts/operatorAuthentication/operatorAuthenticationState';

import ProtectedRoute from "./routes/ProtectedRoute";
import ProtectedRouteOperator from "./routes/ProtectedRouteOperator";

// Carga diferida por ruta: cada pantalla se descarga cuando se visita.
const pagina = (cargar, nombre) => lazy(() => cargar().then((modulo) => ({ default: modulo[nombre] })));

// Inicio  Las primeras vista del comienzo

const Beginning = pagina(() => import('./pages/beginning/Beginning'), 'Beginning');
const Login = pagina(() => import('./pages/beginning/Login'), 'Login');
const ShowProjectsST = pagina(() => import('./pages/beginning/ShowProjectsST'), 'ShowProjectsST');
const ShowProjectsSC = pagina(() => import('./pages/beginning/ShowProjectsSC'), 'ShowProjectsSC');

// Fin  Las primeras vista del comienzo

// Inicio del operador 
const AdminOperator = pagina(() => import('./pages/operator/AdminOperator'), 'AdminOperator');
const OperadorLogin = pagina(() => import('./pages/operator/OperadorLogin'), 'OperadorLogin');
const CreateUserOperator = pagina(() => import('./pages/operator/CreateUserOperator'), 'CreateUserOperator');

// Fin del operador


// Pantallas compartidas entre roles: cada una recibe el rol para sus rutas y variantes.
const LayoutRol = pagina(() => import('./pages/comunes/LayoutRol'), 'LayoutRol');
const Inicio = pagina(() => import('./pages/comunes/Inicio'), 'Inicio');

// Proyecto Socio-Tecnológico (ST)
const GruposST = pagina(() => import('./pages/comunes/GruposST'), 'GruposST');
const CrearGrupoST = pagina(() => import('./pages/comunes/CrearGrupoST'), 'CrearGrupoST');
const RegistrarProyectoST = pagina(() => import('./pages/comunes/RegistrarProyectoST'), 'RegistrarProyectoST');
const AvanzarST = pagina(() => import('./pages/comunes/AvanzarST'), 'AvanzarST');
const DefenderST = pagina(() => import('./pages/comunes/DefenderST'), 'DefenderST');
const ProyectosST = pagina(() => import('./pages/comunes/ProyectosST'), 'ProyectosST');
const EstadoProyectosST = pagina(() => import('./pages/comunes/EstadoProyectosST'), 'EstadoProyectosST');
const RegistrarProyectoCompletoST = pagina(() => import('./pages/comunes/RegistrarProyectoCompletoST'), 'RegistrarProyectoCompletoST');
const ReportesST = pagina(() => import('./pages/comunes/ReportesST'), 'ReportesST');

// Proyecto Socio-Comunitario (SC)
const GruposSC = pagina(() => import('./pages/comunes/GruposSC'), 'GruposSC');
const CrearGrupoSC = pagina(() => import('./pages/comunes/CrearGrupoSC'), 'CrearGrupoSC');
const ProyectosSC = pagina(() => import('./pages/comunes/ProyectosSC'), 'ProyectosSC');
const RegistrarProyectoSC = pagina(() => import('./pages/comunes/RegistrarProyectoSC'), 'RegistrarProyectoSC');
const FinalizarSC = pagina(() => import('./pages/comunes/FinalizarSC'), 'FinalizarSC');
const ReconocimientoSC = pagina(() => import('./pages/comunes/ReconocimientoSC'), 'ReconocimientoSC');
const ReportesSC = pagina(() => import('./pages/comunes/ReportesSC'), 'ReportesSC');

const App = () => {

  return (
    <Router>

      <RoutesState>
        <AuthState>
          <OperatorAuthenticationState>

            <GroupStateST>
              <ProjectStateST>
                <ProjectDefendingStateST>

                  <GroupSCState>
                    <ProjectSCState>

                      <TheOptionsState>

                        <ReportsState>

                          <Suspense fallback={<div className="text-center p-5">Cargando…</div>}>

                          <Routes>

                            <Route path="/" element={<ProtectedRoute user="no_auth" > <Beginning /> </ProtectedRoute>} >
                              <Route path="/" element={<ProtectedRoute user="no_auth" > <Login /> </ProtectedRoute>} />
                              <Route path="/proyecto_socio_tecnologico" element={<ProtectedRoute user="no_auth" > <ShowProjectsST /> </ProtectedRoute>} />
                              <Route path="/proyecto_socio_comunitario" element={<ProtectedRoute user="no_auth" > <ShowProjectsSC /> </ProtectedRoute>} />
                            </Route>

                            {/* operador de usuario */}
                            <Route path="/uepsc/operador" element={<AdminOperator />} >
                              <Route path="/uepsc/operador" element={<ProtectedRouteOperator user="no_operator" > <OperadorLogin /> </ProtectedRouteOperator>} />
                              <Route path="/uepsc/operador/admin" element={<ProtectedRouteOperator user="operator" > <CreateUserOperator /> </ProtectedRouteOperator>} />
                            </Route>

                            {/* usuario docente ST */}
                            <Route path="/teacher_st" element={<ProtectedRoute user="docente_st" > <LayoutRol rol="docente_st" /> </ProtectedRoute>} >
                              <Route path="home" element={<ProtectedRoute user="docente_st" > <Inicio fondo="/fondo2.png" /> </ProtectedRoute>} />

                              <Route path="proyecto_st" element={<ProtectedRoute user="docente_st" > <ProyectosST rol="docente_st" /> </ProtectedRoute>} />
                              <Route path="proyecto_sc" element={<ProtectedRoute user="docente_st" > <ProyectosSC /> </ProtectedRoute>} />

                              <Route path="groups" element={<ProtectedRoute user="docente_st" > <GruposST rol="docente_st" /> </ProtectedRoute>} />
                              <Route path="create_group" element={<ProtectedRoute user="docente_st" >
                                <DataApiUptosState>
                                  <CrearGrupoST rol="docente_st" />
                                </DataApiUptosState>
                              </ProtectedRoute>} />
                              <Route path="register_project" element={<ProtectedRoute user="docente_st" > <RegistrarProyectoST rol="docente_st" /> </ProtectedRoute>} />
                              <Route path="advance" element={<ProtectedRoute user="docente_st" > <AvanzarST rol="docente_st" /> </ProtectedRoute>} />

                            </Route>

                            {/* usuario admin ST */}
                            <Route path="/admin_st" element={<ProtectedRoute user="admin_st" > <LayoutRol rol="admin_st" /> </ProtectedRoute>} >
                              <Route path="home" element={<ProtectedRoute user="admin_st" > <Inicio /> </ProtectedRoute>} />

                              <Route path="proyecto_st" element={<ProtectedRoute user="admin_st" > <ProyectosST rol="admin_st" /> </ProtectedRoute>} />
                              <Route path="proyecto_sc" element={<ProtectedRoute user="admin_st" > <ProyectosSC /> </ProtectedRoute>} />

                              <Route path="groups" element={<ProtectedRoute user="admin_st" > <GruposST rol="admin_st" /> </ProtectedRoute>} />
                              <Route path="create_group" element={<ProtectedRoute user="admin_st" >
                                <DataApiUptosState>
                                  <CrearGrupoST rol="admin_st" />
                                </DataApiUptosState>
                              </ProtectedRoute>} />
                              <Route path="register_project" element={<ProtectedRoute user="admin_st" > <RegistrarProyectoST rol="admin_st" /> </ProtectedRoute>} />
                              <Route path="advance" element={<ProtectedRoute user="admin_st" > <AvanzarST rol="admin_st" /> </ProtectedRoute>} />
                              <Route path="defending" element={<ProtectedRoute user="admin_st" > <DefenderST rol="admin_st" /> </ProtectedRoute>} />
                              <Route path="register_entire_project" element={<ProtectedRoute user="admin_st" > <RegistrarProyectoCompletoST rol="admin_st" /> </ProtectedRoute>} />
                              <Route path="status_project" element={<ProtectedRoute user="admin_st" > <EstadoProyectosST rol="admin_st" /> </ProtectedRoute>} />
                              <Route path="reports_st" element={<ProtectedRoute user="admin_st" > <ReportesST /> </ProtectedRoute>} />

                            </Route>

                            {/* usuario admin SC */}
                            <Route path="/admin_sc" element={<ProtectedRoute user="admin_sc" > <LayoutRol rol="admin_sc" /> </ProtectedRoute>} >
                              <Route path="home" element={<ProtectedRoute user="admin_sc" > <Inicio /> </ProtectedRoute>} />

                              <Route path="proyecto_sc" element={<ProtectedRoute user="admin_sc" > <ProyectosSC /> </ProtectedRoute>} />
                              <Route path="proyecto_st" element={<ProtectedRoute user="admin_sc" > <ProyectosST rol="admin_sc" /> </ProtectedRoute>} />

                              <Route path="register_project" element={<ProtectedRoute user="admin_sc" > <RegistrarProyectoSC rol="admin_sc" /> </ProtectedRoute>} />
                              <Route path="groups" element={<ProtectedRoute user="admin_sc" > <GruposSC rol="admin_sc" /> </ProtectedRoute>} />
                              <Route path="create_group" element={<ProtectedRoute user="admin_sc" > <CrearGrupoSC rol="admin_sc" /> </ProtectedRoute>} />
                              <Route path="ultimar" element={<ProtectedRoute user="admin_sc" > <FinalizarSC rol="admin_sc" /> </ProtectedRoute>} />
                              <Route path="recognition" element={<ProtectedRoute user="admin_sc" > <ReconocimientoSC rol="admin_sc" /> </ProtectedRoute>} />

                              <Route path="reports_sc" element={<ProtectedRoute user="admin_sc" > <ReportesSC /> </ProtectedRoute>} />
                            </Route>

                            {/* usuario admin */}
                            <Route path="/admin" element={<ProtectedRoute user="admin" > <LayoutRol rol="admin" /> </ProtectedRoute>} >

                              <Route index path="home" element={<ProtectedRoute user="admin" > <Inicio /> </ProtectedRoute>} />

                              {/* Proyecto ST */}
                              <Route path="st/proyecto" element={<ProtectedRoute user="admin" > <ProyectosST rol="admin" /> </ProtectedRoute>} />
                              <Route path="st/groups" element={<ProtectedRoute user="admin" > <GruposST rol="admin" /> </ProtectedRoute>} />
                              <Route path="st/create_group" element={<ProtectedRoute user="admin" >
                                <DataApiUptosState>
                                  <CrearGrupoST rol="admin" />
                                </DataApiUptosState>
                              </ProtectedRoute>} />
                              <Route path="st/register_project" element={<ProtectedRoute user="admin" > <RegistrarProyectoST rol="admin" /> </ProtectedRoute>} />
                              <Route path="st/advance" element={<ProtectedRoute user="admin" > <AvanzarST rol="admin" /> </ProtectedRoute>} />
                              <Route path="st/defending" element={<ProtectedRoute user="admin" > <DefenderST rol="admin" /> </ProtectedRoute>} />
                              <Route path="st/register_entire_project" element={<ProtectedRoute user="admin" > <RegistrarProyectoCompletoST rol="admin" /> </ProtectedRoute>} />
                              <Route path="st/status_project" element={<ProtectedRoute user="admin" > <EstadoProyectosST rol="admin" /> </ProtectedRoute>} />

                              {/* Proyecto SC */}
                              <Route path="sc/proyecto" element={<ProtectedRoute user="admin" > <ProyectosSC /> </ProtectedRoute>} />
                              <Route path="sc/register_project" element={<ProtectedRoute user="admin" > <RegistrarProyectoSC rol="admin" /> </ProtectedRoute>} />
                              <Route path="sc/groups" element={<ProtectedRoute user="admin" > <GruposSC rol="admin" /> </ProtectedRoute>} />
                              <Route path="sc/create_group" element={<ProtectedRoute user="admin" > <CrearGrupoSC rol="admin" /> </ProtectedRoute>} />
                              <Route path="sc/ultimar" element={<ProtectedRoute user="admin" > <FinalizarSC rol="admin" /> </ProtectedRoute>} />
                              <Route path="sc/recognition" element={<ProtectedRoute user="admin" > <ReconocimientoSC rol="admin" /> </ProtectedRoute>} />

                              {/* Reportes */}
                              <Route path="reports/reports_sc" element={<ProtectedRoute user="admin" > <ReportesSC /> </ProtectedRoute>} />
                              <Route path="reports/reports_st" element={<ProtectedRoute user="admin" > <ReportesST /> </ProtectedRoute>} />

                            </Route>

                            <Route path="*" element={<p>There's nothing here: 404!</p>} />

                          </Routes>

                          </Suspense>

                        </ReportsState>

                      </TheOptionsState>

                    </ProjectSCState>
                  </GroupSCState>

                </ProjectDefendingStateST>
              </ProjectStateST>
            </GroupStateST>

          </OperatorAuthenticationState>
        </AuthState>
      </RoutesState>

    </Router>
  );

}

export default App;
