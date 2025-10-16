import React, { Component } from 'react'

export default class TablaMultiplicar extends Component {

    cajaNumero=React.createRef();

    generarTabla=(event)=>{
        event.preventDefault();

        let numero=parseInt(this.cajaNumero.current.value);

        console.log(numero);

        var resultado=0;

        var auxMult=[];

        var auxResult=[]

        for (var i=0;i<=10;i++){

             resultado=parseInt(numero*i);

             auxMult.push(i);

             auxResult.push(resultado);
        }
        this.setState({
                numero:numero,
                multiplicador:auxMult,
                resultado:auxResult
            })

            // let aux=[]:
            // let numero=this.cajaNumero.current.value;
            // for(var i=0;i<=10;i++){
                // var operacion= numero +"*"+i;
                // var resultado=numero*i;
                //let dato={
            //     operacion:operacion,
            // resultado:resultado}
            // aux.push(dato)
            // }

    }

    state={
        numero:"",
        multiplicador:[],
        resultado:[],
    }

  render() {
    return (
      <div>
        <h1>Tabla multiplicar</h1>
        <form onSubmit={this.generarTabla}>
            <label>Numero</label>
            <input type="text" ref={this.cajaNumero}></input>
            <button>Multiplicar</button>
        </form>
        <table border={1}>
            <thead>
                <tr>
                    <th>Numero</th>
                    <th>Mult</th>
                    <th>Resultado</th>
                </tr>
            </thead>
            <tbody>
                    {
                        this.state.resultado.map((result,index)=>{
                        console.log(result);
                        return(
                            <tr key={index}>
                            <td style={{textAlign:"right"}}>{this.state.numero}*</td>
                            <td style={{textAlign:"left"}}>{index}</td>
                            <td style={{textAlign:"center"}}>{result}</td>
                            </tr>
                        )
                        })
                    }
                
            </tbody>
        </table>
      </div>
    )
  }
}
