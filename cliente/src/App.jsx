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


// Inicio ProfesorST 

const TeacherST = pagina(() => import('./pages/userTeacherST/TeacherST'), 'TeacherST');
const HomeST2 = pagina(() => import('./pages/userTeacherST/HomeST2'), 'HomeST2');

const GroupsST3 = pagina(() => import('./pages/userTeacherST/GroupsST3'), 'GroupsST3');
const CreateGroupST3 = pagina(() => import('./pages/userTeacherST/CreateGroupST3'), 'CreateGroupST3');
const RegisterProjectST3 = pagina(() => import('./pages/userTeacherST/RegisterProjectST3'), 'RegisterProjectST3');
const AdvanceST3 = pagina(() => import('./pages/userTeacherST/AdvanceST3'), 'AdvanceST3');

const ProjectST3 = pagina(() => import('./pages/userTeacherST/ProjectST3'), 'ProjectST3');
const ProjectSC03 = pagina(() => import('./pages/userTeacherST/ProjectSC03'), 'ProjectSC03');


// Fin ProfesorST 


// Inicio AdminST 

const AdminST = pagina(() => import('./pages/userAdminST/AdminST'), 'AdminST');
const HomeST = pagina(() => import('./pages/userAdminST/HomeST'), 'HomeST');

const GroupsST2 = pagina(() => import('./pages/userAdminST/GroupsST2'), 'GroupsST2');
const CreateGroupST2 = pagina(() => import('./pages/userAdminST/CreateGroupST2'), 'CreateGroupST2');
const RegisterProjectST2 = pagina(() => import('./pages/userAdminST/RegisterProjectST2'), 'RegisterProjectST2');
const AdvanceST2 = pagina(() => import('./pages/userAdminST/AdvanceST2'), 'AdvanceST2');
const DefendingST2 = pagina(() => import('./pages/userAdminST/DefendingST2'), 'DefendingST2');

const ProjectST2 = pagina(() => import('./pages/userAdminST/ProjectST2'), 'ProjectST2');
const ProjectSC02 = pagina(() => import('./pages/userAdminST/ProjectSC02'), 'ProjectSC02');

const RegisterEntireProjectST2 = pagina(() => import('./pages/userAdminST/RegisterEntireProjectST2'), 'RegisterEntireProjectST2');
const StatusProjectST2 = pagina(() => import('./pages/userAdminST/StatusProjectST2'), 'StatusProjectST2');
// reportes
const ReportsST2 = pagina(() => import('./pages/userAdminST/ReportsST2'), 'ReportsST2');

// Fin AdminST 


// Inicio AdminSC

const AdminSC = pagina(() => import('./pages/userAdminSC/AdminSC'), 'AdminSC');
const HomeSC = pagina(() => import('./pages/userAdminSC/HomeSC'), 'HomeSC');

const GroupsSC2 = pagina(() => import('./pages/userAdminSC/GroupsSC2'), 'GroupsSC2');
const CreateGroupSC2 = pagina(() => import('./pages/userAdminSC/CreateGroupSC2'), 'CreateGroupSC2');

const ProjectSC2 = pagina(() => import('./pages/userAdminSC/ProjectSC2'), 'ProjectSC2');
const ProjectST02 = pagina(() => import('./pages/userAdminSC/ProjectST02'), 'ProjectST02'); 

const RegisterProjectSC2 = pagina(() => import('./pages/userAdminSC/RegisterProjectSC2'), 'RegisterProjectSC2');
const FinalizeSC2 = pagina(() => import('./pages/userAdminSC/FinalizeSC2'), 'FinalizeSC2');
const RecognitionSC2 = pagina(() => import('./pages/userAdminSC/RecognitionSC2'), 'RecognitionSC2');
// reportes
const ReportsSC2 = pagina(() => import('./pages/userAdminSC/ReportsSC2'), 'ReportsSC2');


// Fin AdminSC


// Inicio Admin 

const Admin = pagina(() => import('./pages/userAdmin/Admin'), 'Admin');
const Home = pagina(() => import('./pages/userAdmin/Home'), 'Home');

// Proyecto ST 
const GroupsST = pagina(() => import('./pages/userAdmin/st/GroupsST'), 'GroupsST');
const CreateGroupST = pagina(() => import('./pages/userAdmin/st/CreateGroupST'), 'CreateGroupST');
const RegisterProjectST = pagina(() => import('./pages/userAdmin/st/RegisterProjectST'), 'RegisterProjectST');
const AdvanceST = pagina(() => import('./pages/userAdmin/st/AdvanceST'), 'AdvanceST');
const DefendingST = pagina(() => import('./pages/userAdmin/st/DefendingST'), 'DefendingST');
const ProjectST = pagina(() => import('./pages/userAdmin/st/ProjectST'), 'ProjectST');
const RegisterEntireProjectST = pagina(() => import('./pages/userAdmin/st/RegisterEntireProjectST'), 'RegisterEntireProjectST');
const StatusProjectST = pagina(() => import('./pages/userAdmin/st/StatusProjectST'), 'StatusProjectST');

// Proyecto SC
const GroupsSC = pagina(() => import('./pages/userAdmin/sc/GroupsSC'), 'GroupsSC');
const CreateGroupSC = pagina(() => import('./pages/userAdmin/sc/CreateGroupSC'), 'CreateGroupSC');
const ProjectSC = pagina(() => import('./pages/userAdmin/sc/ProjectSC'), 'ProjectSC');
const RegisterProjectSC = pagina(() => import('./pages/userAdmin/sc/RegisterProjectSC'), 'RegisterProjectSC');
const FinalizeSC = pagina(() => import('./pages/userAdmin/sc/FinalizeSC'), 'FinalizeSC');
const RecognitionSC = pagina(() => import('./pages/userAdmin/sc/RecognitionSC'), 'RecognitionSC');

// Reports
const ReportsST = pagina(() => import('./pages/userAdmin/reports/ReportsST'), 'ReportsST');
const ReportsSC = pagina(() => import('./pages/userAdmin/reports/ReportsSC'), 'ReportsSC');

// Fin Admin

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
                            <Route path="/teacher_st" element={<ProtectedRoute user="docente_st" > <TeacherST /> </ProtectedRoute>} >
                              <Route path="home" element={<ProtectedRoute user="docente_st" > <HomeST2 /> </ProtectedRoute>} />

                              <Route path="proyecto_st" element={<ProtectedRoute user="docente_st" > <ProjectST3 /> </ProtectedRoute>} />
                              <Route path="proyecto_sc" element={<ProtectedRoute user="docente_st" > <ProjectSC03 /> </ProtectedRoute>} />

                              <Route path="groups" element={<ProtectedRoute user="docente_st" > <GroupsST3 /> </ProtectedRoute>} />
                              <Route path="create_group" element={<ProtectedRoute user="docente_st" >
                                <DataApiUptosState>
                                  <CreateGroupST3 />
                                </DataApiUptosState>
                              </ProtectedRoute>} />
                              <Route path="register_project" element={<ProtectedRoute user="docente_st" > <RegisterProjectST3 /> </ProtectedRoute>} />
                              <Route path="advance" element={<ProtectedRoute user="docente_st" > <AdvanceST3 /> </ProtectedRoute>} />

                            </Route>

                            {/* usuario admin ST */} 
                            <Route path="/admin_st" element={<ProtectedRoute user="admin_st" > <AdminST /> </ProtectedRoute>} >
                              <Route path="home" element={<ProtectedRoute user="admin_st" > <HomeST /> </ProtectedRoute>} />

                              <Route path="proyecto_st" element={<ProtectedRoute user="admin_st" > <ProjectST2 /> </ProtectedRoute>} />
                              <Route path="proyecto_sc" element={<ProtectedRoute user="admin_st" > <ProjectSC02 /> </ProtectedRoute>} />

                              <Route path="groups" element={<ProtectedRoute user="admin_st" > <GroupsST2 /> </ProtectedRoute>} />
                              <Route path="create_group" element={<ProtectedRoute user="admin_st" >
                                <DataApiUptosState>
                                  <CreateGroupST2 />
                                </DataApiUptosState>
                              </ProtectedRoute>} />
                              <Route path="register_project" element={<ProtectedRoute user="admin_st" > <RegisterProjectST2 /> </ProtectedRoute>} />
                              <Route path="advance" element={<ProtectedRoute user="admin_st" > <AdvanceST2 /> </ProtectedRoute>} />
                              <Route path="defending" element={<ProtectedRoute user="admin_st" > <DefendingST2 /> </ProtectedRoute>} />
                              <Route path="register_entire_project" element={<ProtectedRoute user="admin_st" > <RegisterEntireProjectST2 /> </ProtectedRoute>} />
                              <Route path="status_project" element={<ProtectedRoute user="admin_st" > <StatusProjectST2 /> </ProtectedRoute>} />
                              
                              <Route path="reports_st" element={<ProtectedRoute user="admin_st" > <ReportsST2 /> </ProtectedRoute>} />

                            </Route> 

                            {/* usuario admin SC */} 
                            <Route path="/admin_sc" element={<ProtectedRoute user="admin_sc" > <AdminSC /> </ProtectedRoute>} >
                              <Route path="home" element={<ProtectedRoute user="admin_sc" > <HomeSC /> </ProtectedRoute>} />

                              <Route path="proyecto_sc" element={<ProtectedRoute user="admin_sc" > <ProjectSC2 /> </ProtectedRoute>} />
                              <Route path="proyecto_st" element={<ProtectedRoute user="admin_sc" > <ProjectST02 /> </ProtectedRoute>} />
                              
                              <Route path="register_project" element={<ProtectedRoute user="admin_sc" > <RegisterProjectSC2 /> </ProtectedRoute>} />
                              <Route path="groups" element={<ProtectedRoute user="admin_sc" > <GroupsSC2 /> </ProtectedRoute>} />
                              <Route path="create_group" element={<ProtectedRoute user="admin_sc" > <CreateGroupSC2 /> </ProtectedRoute>} />
                              <Route path="ultimar" element={<ProtectedRoute user="admin_sc" > <FinalizeSC2 /> </ProtectedRoute>} />
                              <Route path="recognition" element={<ProtectedRoute user="admin_sc" > <RecognitionSC2 /> </ProtectedRoute>} />
                              
                              <Route path="reports_sc" element={<ProtectedRoute user="admin_sc" > <ReportsSC2 /> </ProtectedRoute>} />
                            </Route>

                            {/* usuario admin */}
                            <Route path="/admin" element={<ProtectedRoute user="admin" > <Admin /> </ProtectedRoute>} >

                              <Route index path="home" element={<ProtectedRoute user="admin" > <Home /> </ProtectedRoute>} />

                              {/* Proyecto ST */}
                              <Route path="st/proyecto" element={<ProtectedRoute user="admin" > <ProjectST /> </ProtectedRoute>} />
                              <Route path="st/groups" element={<ProtectedRoute user="admin" > <GroupsST /> </ProtectedRoute>} />
                              <Route path="st/create_group" element={<ProtectedRoute user="admin" >
                                <DataApiUptosState>
                                  <CreateGroupST />
                                </DataApiUptosState>
                              </ProtectedRoute>} />
                              <Route path="st/register_project" element={<ProtectedRoute user="admin" > <RegisterProjectST /> </ProtectedRoute>} />
                              <Route path="st/advance" element={<ProtectedRoute user="admin" > <AdvanceST /> </ProtectedRoute>} />
                              <Route path="st/defending" element={<ProtectedRoute user="admin" > <DefendingST /> </ProtectedRoute>} />
                              <Route path="st/register_entire_project" element={<ProtectedRoute user="admin" > <RegisterEntireProjectST /> </ProtectedRoute>} />
                              <Route path="st/status_project" element={<ProtectedRoute user="admin" > <StatusProjectST /> </ProtectedRoute>} />

                              {/* Proyecto SC */}
                              <Route path="sc/proyecto" element={<ProtectedRoute user="admin" > <ProjectSC /> </ProtectedRoute>} />
                              <Route path="sc/register_project" element={<ProtectedRoute user="admin" > <RegisterProjectSC /> </ProtectedRoute>} />
                              <Route path="sc/groups" element={<ProtectedRoute user="admin" > <GroupsSC /> </ProtectedRoute>} />
                              <Route path="sc/create_group" element={<ProtectedRoute user="admin" > <CreateGroupSC /> </ProtectedRoute>} />
                              <Route path="sc/ultimar" element={<ProtectedRoute user="admin" > <FinalizeSC /> </ProtectedRoute>} />
                              <Route path="sc/recognition" element={<ProtectedRoute user="admin" > <RecognitionSC /> </ProtectedRoute>} />

                              {/* Reportes */}
                              <Route path="reports/reports_sc" element={<ProtectedRoute user="admin" > <ReportsSC /> </ProtectedRoute>} />
                              <Route path="reports/reports_st" element={<ProtectedRoute user="admin" > <ReportsST /> </ProtectedRoute>} />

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
