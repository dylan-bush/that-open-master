import * as React from 'react';
import { IProject, ProjectRole, ProjectStatus } from '../classes/Project';
import { ProjectsManager } from '../classes/ProjectsManager';


export function ProjectsPage() {
  const projectsManager = new ProjectsManager();
  const onNewProjectClick = () => {
    const modal = document.getElementById("new-project-modal");
    if (modal instanceof HTMLDialogElement) {
        modal.open ? modal.close() : modal.showModal();
    }
    else {
        console.warn(`Modal with ID new-project-modal not found`);
    }
  }

  const onFormSubmit = (e: React.FormEvent) => {
    const projectForm = document.getElementById("new-project-form") as HTMLFormElement;
    if (!(projectForm && projectForm instanceof HTMLFormElement)) {return}
    e.preventDefault();
                //create object based on a class using 'new' keyword
                //creating a new instance of a FormData object
                //error on projectForm because it is of type HTMLElement, we need to validate it as HTMLFormElement
      const formData = new FormData(projectForm);
                //Set default date to one year from now if no date is provided
      const dateInput = formData.get("projectCompletionDate") as string;
      const defaultDate = new Date();
      defaultDate.setFullYear(defaultDate.getFullYear() + 1);
                //const projectData = Object.fromEntries(formData.entries());
                /*SYNTAX EXPLANATION: 
                the use of "IProject" specifies the interface that is being used to define the shape and requirements of the object being created.
                the "as" keyword is used for Type Assertion, which tells the script to treat the value of the "formData.get()" method as a specific data type, such as string.
                For the date, I'm not sure why we have to use "as string" and then convert it to a Date object, but it seems to be necessary for the code to work correctly.
                */
      const projectData: IProject = {
          projectName: (formData.get("projectName") as string),
          projectDescription: formData.get("projectDescription") as string,
          projectStatus: formData.get("projectStatus") as ProjectStatus,
          projectRole: formData.get("projectRole") as ProjectRole,
          projectCompletionDate: dateInput ? new Date(dateInput) : defaultDate
      };
    
                //create a new instance of the Project class we created in project.ts
                //we pass the project name from the form data to the constructor of the Project class
      const projectNameError = document.getElementById("project-name-error");

      try {
          const project = projectsManager.newProject(projectData);
          //console.log("Project Data: ", projectData);
            if (projectNameError) {
              projectNameError.textContent = ""
              projectNameError.classList.remove("visible")
            }

            const editProjectNameError = document.getElementById("edit-project-name-error")
            if (editProjectNameError) {
              editProjectNameError.textContent = ""
              editProjectNameError.classList.remove("visible")
            }
          projectForm.reset();
          console.log(project);
           const modal = document.getElementById("new-project-modal");
            if (modal instanceof HTMLDialogElement) {
                modal.open ? modal.close() : modal.showModal();
            }
            else {
                console.warn(`Modal with ID new-project-modal not found`);
            }
      } catch (error) {
          if (projectNameError) {
              projectNameError.textContent = String(error);
              projectNameError.classList.add("visible");
          }
      }

  }

    
  
  
  return (
    <div className="page" id="projects-page">
  {/* PROJECTS POPUP MODAL */}
  <dialog id="new-project-modal">
    <form onSubmit={(e) => onFormSubmit(e)} id="new-project-form">
      <h2>New Project</h2>
      <div className="input-list">
        <div className="form-field-container">
          <div className="field-label">
            <span className="material-icons-round">apartment</span>
            <label>Project Name</label>
          </div>
          <input
            name="projectName"
            type="text"
            placeholder="Enter a name for the project..."
          />
          <p id="project-name-error" className="field-error" />
          <p className="field-tip">
            TIP: This name should be short and descriptive.
          </p>
        </div>
        <div className="form-field-container">
          <div className="field-label">
            <span className="material-icons-round">text_snippet</span>
            <label>Project Description</label>
          </div>
          <textarea
            name="projectDescription"
            cols={30}
            rows={5}
            placeholder="Write a brief description of the project..."
            defaultValue={""}
          />
        </div>
        <div className="form-field-container">
          <div className="field-label">
            <span className="material-icons-round">people</span>
            <label>Role</label>
          </div>
          <select name="projectRole">
            <option>Architect</option>
            <option>Engineer</option>
            <option>Developer</option>
          </select>
        </div>
        <div className="form-field-container">
          <div className="field-label">
            <span className="material-icons-round">incomplete_circle</span>
            <label>Status</label>
          </div>
          <select name="projectStatus">
            <option>Pending</option>
            <option>Active</option>
            <option>Completed</option>
          </select>
        </div>
        <div className="form-field-container">
          <div className="field-label">
            <span className="material-icons-round">calendar_month</span>
            <label>Target Completion Date</label>
          </div>
          <input name="projectCompletionDate" type="date" />
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 10,
          padding: "20px 20px 20px 0px"
        }}
      >
        <button id="cancel-project-btn" type="button">
          Cancel
        </button>
        <button type="submit">Accept</button>
      </div>
    </form>
  </dialog>
  {/* END PROJECTS POPUP MODAL */}
  {/* PROJECTS PAGE CONTENT */}
  <header>
    <h2>Projects</h2>
    <div style={{ display: "flex", alignItems: "center", columnGap: 10 }}>
      <span className="material-icons-round" id="export-btn">
        file_download
      </span>
      <span className="material-icons-round" id="import-btn">
        file_upload
      </span>
      <button onClick={onNewProjectClick} id="new-project-btn">
        <span className="material-icons-round">add</span> New Project
      </button>
    </div>
  </header>
  <div id="project-list" />
</div>


    )
}