import React, { useState, useContext, useEffect } from "react";
import projectSCContext from "../../contexts/projectSC/projectSCContext";
import theOptionsContext from "../../contexts/theOptions/theOptionsContext";

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import '../../styles/home.css';

import { CardProyectoSC } from '../../components/molecules/CardProyectoSC';
import { CardNotProyecto } from '../../components/molecules/CardNotProyecto';
import { ComponentSelect } from '../../components/atoms/ComponentSelect';
import { ComponentInput } from '../../components/atoms/ComponentInput';
import { ModalProjectSC } from "../../components/molecules/ModalProjectSC";
import Button from "react-bootstrap/esm/Button";

const ShowProjectsSC = ({ }) => {

	const ProjectSCContext = useContext(projectSCContext);
	const {
		searchFinishedProjectsSC,
		dataFinishedProjectsSC,
		completeProjectDataSC,
		dataCompleteProjectDataSC,
	} = ProjectSCContext;

	const TheOptionsContext = useContext(theOptionsContext);
	const {
		getMunicipalities,
		getParishes,
		getCommunity,
		// getTypeProjects,
		// getLineResearch, getCommunalCouncil,
		// getMethodology,
		allMunicipalities,
		allParishes,
		// allTypeProjects,
		// allLineResearch, 
		dataCommunity,
		// dataCommunalCouncil,
		// dataMethodology
	} = TheOptionsContext;

	const [sTProject, changeSTProject] = useState({ active: false });



	const [inputDateFrom, changeInputDateFrom] = useState({ campo: null, valido: null });
	const [inputDateTo, changeInputDateTo] = useState({ campo: null, valido: null });

	const [inputSearch, changeInputSearch] = useState({ campo: null, valido: null });
	const [theShowState, changeTheShowState] = useState({ campo: [] });
	const [showState, changeShowState] = useState(false);

	// const optionTrayecto = [{ id: 1, option: "trayecto 1" }, { id: 2, option: "trayecto 2" }, { id: 3, option: "trayecto 3" }, { id: 4, option: "trayecto 4" },]
	const [activeSelection, changeActiveSelection] = useState({ municipio: false, parroquia: true, comunidad: true, consejoComunal: true });

	const [selectMunicipality, changeSelectMunicipality] = useState({ campo: null, valido: null });
	const [selectParish, changeSelectParish] = useState({ campo: null, valido: null });
	const [optionParroquia, changeOptionParroquia] = useState([]);
	const [selectComunidad, changeSelectComunidad] = useState({ campo: null, valido: null });
	// const [selectMethodology, changeSelectMethodology] = useState({ campo: null, valido: null });
	// const [selectTrayecto, changeSelectTrayecto] = useState({ campo: null, valido: null });

	const showProject = async (e) => {

		await completeProjectDataSC(e.target.id)
		changeSTProject({ active: !sTProject.active });
	}

	const exitProject = async () => {

		changeSTProject({ active: !sTProject.active });
	}

	const functionFilterParishes = async (e) => {

		let array = [];

		for (const iterator of allParishes) {

			if (e === iterator.id_municipio) {

				array.push(iterator)
			}

		}

		await changeOptionParroquia(array);
		changeActiveSelection({ municipio: false, parroquia: false, comunidad: true });
		changeSelectParish({ ...selectParish, campo: 0, valido: null })
		changeSelectComunidad({ ...selectComunidad, campo: 0, valido: null })

	}

	const functionFilterCommunity = async (e) => {

		await getCommunity(e);
		changeActiveSelection({ ...activeSelection, comunidad: false });
		changeSelectComunidad({ ...selectComunidad, campo: 0, valido: null })
	}

	useEffect(() => {

		// Buscar los proyectos finalizados
		searchFinishedProjectsSC({
			"municipio": null,
			"parroquia": null,
			"fechaDesde": null,
			"fechaAsta": null,
		});

		getMunicipalities();
		getParishes();

	}, []);

	// limpio los campos input que se usan para las busqueda
	const cleanInput = () => {

		changeSelectMunicipality({ ...selectMunicipality, campo: 0 });
		changeSelectParish({ ...selectParish, campo: 0 });
		changeInputSearch({ ...inputSearch, campo: "" });

		changeInputDateFrom({ ...inputDateFrom, campo: "dd/mm/aaaa" });
		changeInputDateTo({ ...inputDateTo, campo: "dd/mm/aaaa" });

		changeActiveSelection({ municipio: false, parroquia: true });

		changeShowState(false);

		// Buscar los proyectos finalizados
		searchFinishedProjectsSC({
			"municipio": null,
			"parroquia": null,
			"fechaDesde": null,
			"fechaAsta": null,
		});

	}

	const onSubmit = async () => {

		// console.log("hola master")

		await searchFinishedProjectsSC({
			"municipio": selectMunicipality.campo,
			"parroquia": selectParish.campo,
			"comunidad": selectComunidad.campo,
			"fechaDesde": inputDateFrom.campo === "dd/mm/aaaa" ? null : inputDateFrom.campo,
			"fechaAsta": inputDateTo.campo === "dd/mm/aaaa" ? null : inputDateTo.campo,
		})

		searchFunction();

	}

	// ----------------------------Input Buscador--------------------------------------------------------

	// funcion que uso para filtrar los proyectos 
	const searchFunction = () => {

		let search = inputSearch.campo;
		let control1 = [];

		if (search !== "" && search !== null && search !== " " && !!dataFinishedProjectsSC) {

			let cleanSearch = search.toLowerCase().replace(/[!¡¿?.,-_]/, '');
			cleanSearch = removeAccents(cleanSearch);

			for (const element of dataFinishedProjectsSC) {

				const theData = element.titulo;
				let cleanData = theData.toLowerCase().replace(/[!¡¿?.,-_]/, '');
				cleanData = removeAccents(cleanData);

				if (cleanData.includes(cleanSearch)) {

					control1.push(element);

				}

			}

			changeTheShowState({ campo: control1 });

			changeShowState(true);

		} else {

			changeShowState(false);
		}

	}

	const removeAccents = (theString) => {
		const theAccent = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U' };
		return theString.split('').map(lyrics => theAccent[lyrics] || lyrics).join('').toString();
	}

	// -------------------------------------------------------------------------------------

	return (

		<div className="px-5">

			<Col className="">

				{sTProject.active === false ? null : <ModalProjectSC showProject={exitProject} data={dataCompleteProjectDataSC} />}

				<Row className="pb-3">
					<h1>Proyectos servicios comunitarios</h1>
				</Row>

				<Row className='shadow d-flex justify-content-center ps-3 pb-4 pt-4 secondary_b'>

					<Col>
						<Row className="pb-3 gap-1">

							<Col className="col-2">
								<ComponentSelect
									textLabel="Municipio"
									name="municipality"
									title="municipio"
									style="inputSelect"
									option={allMunicipalities}
									estado={selectMunicipality}
									cambiarEstado={changeSelectMunicipality}
									changeFunction={functionFilterParishes}
									disabled={activeSelection.municipio}
								/>
							</Col>

							<Col className="col-2">
								<ComponentSelect
									textLabel="Parroquia"
									name="Parish"
									title="parroquia"
									style="inputSelect"
									option={optionParroquia}
									estado={selectParish}
									cambiarEstado={changeSelectParish}
									changeFunction={functionFilterCommunity}
									disabled={activeSelection.parroquia}
								/>
							</Col>

							<Col className="col-3">

								<ComponentSelect
									textLabel="Comunidad"
									name="comunidad"
									title="comunidad"
									style="inputSelect"
									option={dataCommunity}
									estado={selectComunidad}
									cambiarEstado={changeSelectComunidad}
									disabled={activeSelection.comunidad}
								/>

							</Col>

							<Col md="4" className="ps-5">
								<ComponentInput
									textLabel="Buscar por titulo"
									name="Seeker"
									style="inputBuscador1"
									// style="input"
									bootStrap="form-control"
									type="text"
									estado={inputSearch}
									cambiarEstado={changeInputSearch}
									funcion={searchFunction}
								/>
							</Col>

						</Row>


						<Row>

							<Col className="col-3">
								<ComponentInput
									textLabel="Fecha desde"
									name="dateFrom"
									style="inputDate1"
									// style="input"
									bootStrap="form-control"
									type="date"
									estado={inputDateFrom}
									cambiarEstado={changeInputDateFrom}
								/>
							</Col>

							<Col className="col-3">
								<ComponentInput
									textLabel="Fecha hasta"
									name="dateTo"
									style="inputDate1"
									// style="input"
									bootStrap="form-control"
									type="date"
									estado={inputDateTo}
									cambiarEstado={changeInputDateTo}
								/>
							</Col>

							<Col className="col-1">
							
							</Col>

							<Col className="">
								<Row className="justify-content-end pt-4 px-5">

									<Col className="col-3 mx-3">
										<Button onClick={cleanInput} className="tertiary_b2 button_2">Limpiar</Button>
									</Col>

									<Col className="col-3">
										<Button onClick={onSubmit} className="tertiary_b2 button_2">Buscar</Button>
									</Col>

								</Row>
							</Col>

						</Row>
					</Col>
				</Row>

				<div className='galeria_grid pt-4 ps-3'>

					{!!dataFinishedProjectsSC && dataFinishedProjectsSC != null ? showState === true ? (
						// si se esta filtrando por el campo input text
						theShowState.campo.map(p => (

							<div className="ps-2">

								<CardProyectoSC
									data={p}
									showProject={showProject}
								/>

							</div>

						))

					) : (
						// si no
						dataFinishedProjectsSC.map(p => (

							<div className="ps-2">

								<CardProyectoSC
									data={p}
									showProject={showProject}
								/>

							</div>

						))

					) : (

						<CardNotProyecto />

					)}



				</div>

			</Col>

		</div>
	);

}

export { ShowProjectsSC };
