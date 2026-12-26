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

// Inicio  Las primeras vista del comienzo

import { Beginning } from './pages/beginning/Beginning';
import { Login } from './pages/beginning/Login';
import { ShowProjectsST } from './pages/beginning/ShowProjectsST';
import { ShowProjectsSC } from './pages/beginning/ShowProjectsSC';

// Fin  Las primeras vista del comienzo

// Inicio del operador 
import { AdminOperator } from './pages/operator/AdminOperator';
import { OperadorLogin } from './pages/operator/OperadorLogin';
import { CreateUserOperator } from './pages/operator/CreateUserOperator';

// Fin del operador


// Inicio ProfesorST 

import { TeacherST } from "./pages/userTeacherST/TeacherST";
import { HomeST2 } from "./pages/userTeacherST/HomeST2";

import { GroupsST3 } from "./pages/userTeacherST/GroupsST3";
import { CreateGroupST3 } from "./pages/userTeacherST/CreateGroupST3";
import { RegisterProjectST3 } from "./pages/userTeacherST/RegisterProjectST3";
import { AdvanceST3 } from "./pages/userTeacherST/AdvanceST3";

import { ProjectST3 } from "./pages/userTeacherST/ProjectST3";
import { ProjectSC03 } from "./pages/userTeacherST/ProjectSC03";


// Fin ProfesorST 


// Inicio AdminST 

import { AdminST } from "./pages/userAdminST/AdminST";
import { HomeST } from "./pages/userAdminST/HomeST";

import { GroupsST2 } from "./pages/userAdminST/GroupsST2";
import { CreateGroupST2 } from "./pages/userAdminST/CreateGroupST2";
import { RegisterProjectST2 } from "./pages/userAdminST/RegisterProjectST2";
import { AdvanceST2 } from "./pages/userAdminST/AdvanceST2";
import { DefendingST2 } from "./pages/userAdminST/DefendingST2";

import { ProjectST2 } from "./pages/userAdminST/ProjectST2";
import { ProjectSC02 } from "./pages/userAdminST/ProjectSC02";

import { RegisterEntireProjectST2 } from "./pages/userAdminST/RegisterEntireProjectST2";
import { StatusProjectST2 } from "./pages/userAdminST/StatusProjectST2";
// reportes
import { ReportsST2 } from "./pages/userAdminST/ReportsST2";

// Fin AdminST 


// Inicio AdminSC

import { AdminSC } from "./pages/userAdminSC/AdminSC";
import { HomeSC } from "./pages/userAdminSC/HomeSC";

import { GroupsSC2 } from "./pages/userAdminSC/GroupsSC2";
import { CreateGroupSC2 } from "./pages/userAdminSC/CreateGroupSC2";

import { ProjectSC2 } from "./pages/userAdminSC/ProjectSC2";
import { ProjectST02 } from "./pages/userAdminSC/ProjectST02"; 

import { RegisterProjectSC2 } from "./pages/userAdminSC/RegisterProjectSC2";
import { FinalizeSC2 } from "./pages/userAdminSC/FinalizeSC2";
import { RecognitionSC2 } from "./pages/userAdminSC/RecognitionSC2";
// reportes
import { ReportsSC2 } from "./pages/userAdminSC/ReportsSC2";


// Fin AdminSC


// Inicio Admin 

import { Admin } from "./pages/userAdmin/Admin";
import { Home } from './pages/userAdmin/Home';

// Proyecto ST 
import { GroupsST } from "./pages/userAdmin/st/GroupsST";
import { CreateGroupST } from "./pages/userAdmin/st/CreateGroupST";
import { RegisterProjectST } from "./pages/userAdmin/st/RegisterProjectST";
import { AdvanceST } from "./pages/userAdmin/st/AdvanceST";
import { DefendingST } from "./pages/userAdmin/st/DefendingST";
import { ProjectST } from "./pages/userAdmin/st/ProjectST";
import { RegisterEntireProjectST } from "./pages/userAdmin/st/RegisterEntireProjectST";
import { StatusProjectST } from "./pages/userAdmin/st/StatusProjectST";

// Proyecto SC
import { GroupsSC } from "./pages/userAdmin/sc/GroupsSC";
import { CreateGroupSC } from "./pages/userAdmin/sc/CreateGroupSC";
import { ProjectSC } from "./pages/userAdmin/sc/ProjectSC";
import { RegisterProjectSC } from "./pages/userAdmin/sc/RegisterProjectSC";
import { FinalizeSC } from "./pages/userAdmin/sc/FinalizeSC";
import { RecognitionSC } from "./pages/userAdmin/sc/RecognitionSC";

// Reports
import { ReportsST } from "./pages/userAdmin/reports/ReportsST";
import { ReportsSC } from "./pages/userAdmin/reports/ReportsSC";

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
