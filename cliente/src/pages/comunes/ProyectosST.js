import React, { useState, useContext, useEffect } from "react";
import projectDefendingContext from "../../contexts/projectDefendingST/projectDefendingContext";
import theOptionsContext from "../../contexts/theOptions/theOptionsContext";

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import '../../styles/home.css';

import { CardProyecto } from '../../components/molecules/CardProyecto';
import { CardNotProyecto } from '../../components/molecules/CardNotProyecto';
import { ComponentSelect } from '../../components/atoms/ComponentSelect';
import { ComponentInput } from '../../components/atoms/ComponentInput';
import { ModalProjectSTAdmin } from "../../components/molecules/ModalProjectSTAdmin";
import { ModalProjectST } from "../../components/molecules/ModalProjectST";
import Button from "react-bootstrap/esm/Button";
 
const ProyectosST = ({ rol = "admin" }) => {

	const ProjectDefendingContext = useContext(projectDefendingContext);
	const {
		searchFinishedProjects,
		dataFinishedProjects,
		completeProjectDataSTAdmin,
		dataCompleteProjectDataSTAdmin,
		completeProjectDataST,
		dataCompleteProjectDataST
	} = ProjectDefendingContext;

	const esDocente = rol === "docente_st";
	const completarProyecto = esDocente ? completeProjectDataST : completeProjectDataSTAdmin;
	const datosProyectoCompleto = esDocente ? dataCompleteProjectDataST : dataCompleteProjectDataSTAdmin;

	const TheOptionsContext = useContext(theOptionsContext);
	const {
		getMunicipalities, getParishes,
		// getCommunity, getTypeProjects,
		// getLineResearch, getCommunalCouncil,
		getMethodology,
		allMunicipalities, allParishes,
		// allTypeProjects,
		// allLineResearch, dataCommunity, dataCommunalCouncil,
		dataMethodology
	} = TheOptionsContext;

	const [sTProject, changeSTProject] = useState({ active: false });

	const [inputDateFrom, changeInputDateFrom] = useState({ campo: null, valido: null });
	const [inputDateTo, changeInputDateTo] = useState({ campo: null, valido: null });

	const [inputSearch, changeInputSearch] = useState({ campo: null, valido: null });
	const [theShowState, changeTheShowState] = useState({ campo: [] });
	const [showState, changeShowState] = useState(false);

	const optionTrayecto = [{ id: 1, option: "trayecto 1" }, { id: 2, option: "trayecto 2" }, { id: 3, option: "trayecto 3" }, { id: 4, option: "trayecto 4" },]
	const [activeSelection, changeActiveSelection] = useState({ municipio: false, parroquia: true, comunidad: true, consejoComunal: true });

	const [selectMunicipality, changeSelectMunicipality] = useState({ campo: null, valido: null });
	const [selectParish, changeSelectParish] = useState({ campo: null, valido: null });
	const [optionParroquia, changeOptionParroquia] = useState([]);
	const [selectMethodology, changeSelectMethodology] = useState({ campo: null, valido: null });
	const [selectTrayecto, changeSelectTrayecto] = useState({ campo: null, valido: null });


	const showProject = async (e) => {

		await completarProyecto(e.target.id)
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
		changeActiveSelection({ municipio: false, parroquia: false });
		changeSelectParish({ ...selectParish, campo: 0, valido: null })
		// changeSelectComunidad({ ...selectComunidad, campo: 0 })
		// changeSelectConsejoComunal({ ...selectConsejoComunal, campo: 0 })
	}

	useEffect(() => {

		// Buscar los proyectos finalizados
		searchFinishedProjects({
			"municipio": null,
			"parroquia": null,
			"metodologia": null,
			"fechaDesde": null,
			"fechaAsta": null,
			"trayecto": null
		});

		getMunicipalities();
		getParishes();
		// getTypeProjects();
		// getLineResearch();
		getMethodology();

	}, []);

	// limpio los campos input que se usan para las busqueda
	const cleanInput = () => {

		changeSelectMunicipality({ ...selectMunicipality, campo: 0 });
		changeSelectParish({ ...selectParish, campo: 0 });
		changeSelectMethodology({ ...selectMethodology, campo: 0 });
		changeInputSearch({ ...inputSearch, campo: "" });

		changeInputDateFrom({ ...inputDateFrom, campo: "dd/mm/aaaa" });
		changeInputDateTo({ ...inputDateTo, campo: "dd/mm/aaaa" });
		changeSelectTrayecto({ ...selectTrayecto, campo: 0 });

		changeActiveSelection({ municipio: false, parroquia: true });

		changeShowState(false);

		// Buscar los proyectos finalizados
		searchFinishedProjects({
			"municipio": null,
			"parroquia": null,
			"metodologia": null,
			"fechaDesde": null,
			"fechaAsta": null,
			"trayecto": null
		});

	}

	const onSubmit = async () => {

		await searchFinishedProjects({
			"municipio": selectMunicipality.campo,
			"parroquia": selectParish.campo,
			"metodologia": selectMethodology.campo,
			"fechaDesde": inputDateFrom.campo === "dd/mm/aaaa" ? null : inputDateFrom.campo,
			"fechaAsta": inputDateTo.campo === "dd/mm/aaaa" ? null : inputDateTo.campo,
			"trayecto": selectTrayecto.campo
		})

		searchFunction();

	}


	// ----------------------------Input Buscador--------------------------------------------------------

	// funcion que uso para filtrar los proyectos 
	const searchFunction = () => {

		let search = inputSearch.campo;
		let control1 = [];

		if (search !== "" && search !== null && search !== " " && !!dataFinishedProjects) {

			let cleanSearch = search.toLowerCase().replace(/[!¡¿?.,-_]/, '');
			cleanSearch = removeAccents(cleanSearch);

			for (const element of dataFinishedProjects) {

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

		<Col className="">

			{sTProject.active === false ? null : esDocente
				? <ModalProjectST showProject={exitProject} data={datosProyectoCompleto} />
				: <ModalProjectSTAdmin showProject={exitProject} data={datosProyectoCompleto} />}

			<Row className="pb-3">
				<h1>Proyectos Socio Tecnologicos</h1>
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
								disabled={activeSelection.parroquia}
							/>
						</Col>

						<Col className="col-3">
							<ComponentSelect
								textLabel="Metodología"
								name="methodology"
								title="metodología"
								style="inputSelect"
								option={dataMethodology}
								estado={selectMethodology}
								cambiarEstado={changeSelectMethodology}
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
							<ComponentSelect
								textLabel="Trayecto"
								name="trayecto"
								title="trayecto"
								style="inputSelect"
								option={optionTrayecto}
								estado={selectTrayecto}
								cambiarEstado={changeSelectTrayecto}
							/>
						</Col>

						<Col className="">
							<Row className="justify-content-end pt-4 px-5">

								<Col className="col-3">
									<Button onClick={onSubmit} className="tertiary_b2 button_2">Buscar</Button>
								</Col>

								<Col className="col-3 mx-3">
									<Button onClick={cleanInput} className="tertiary_b2 button_2">Limpiar</Button>
								</Col>

							</Row>
						</Col>

					</Row>
				</Col>
			</Row>

			<div className='galeria_grid pt-4 ps-3'>

				{!!dataFinishedProjects && dataFinishedProjects != null ? showState === true ? (
					// si se esta filtrando por el campo input text
					theShowState.campo.map(p => (

						<div className="ps-2">

							<CardProyecto
								data={p}
								showProject={showProject}
							/>

						</div>

					))

				) : (
					// si no
					dataFinishedProjects.map(p => (

						<div className="ps-2">

							<CardProyecto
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

	);

}

export { ProyectosST };
