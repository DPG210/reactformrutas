import React, { Component } from 'react'

export default class FormSimple extends Component {

    //NECESITAMOS CREAR UNA VARIABLE DE REFERENCIA PARA
    //CADA OBJETO DE FORMULARIO
    cajaNombre=React.createRef();

    peticionFormulario=(event)=>{
        //DETENEMOS EL SUBMIT DEL FORMULARIO
        event.preventDefault();
        console.log("Peticion lista!!");
        //PARA RECUPERAR EL VALOR DE UN OBJETO React:
        let nombre=this.cajaNombre.current.value;

        console.log("Mi nombre es "+nombre);
        this.setState({
          nombre:nombre
        })
    }

    state={
      nombre:""
    }

  render() {
    return (
      <div>
        <h1>Formulario</h1>
        <h2>Nombre es {this.state.nombre}</h2>
        <form onSubmit={this.peticionFormulario}>
            <label>Nombre</label>
            <input type='text' ref={this.cajaNombre}></input>
            <button>Realizar peticion</button>
        </form>
        
      </div>
    )
  }
}
