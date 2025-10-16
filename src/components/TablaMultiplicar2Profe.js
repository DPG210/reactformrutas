import React, { Component } from 'react'

export default class TablaMultiplicar2Profe extends Component {

    selectNumero=React.createRef();

    generarTabla=(event)=>{
        event.preventDefault();

        // let numero=parseInt(this.selectNumero.current.value);

        // console.log(numero);

        // var resultado=0;

        // var auxMult=[];

        // var auxResult=[]

        // for (var i=0;i<=10;i++){

        //      resultado=parseInt(numero*i);

        //      auxMult.push(i);

        //      auxResult.push(resultado);
        // }
        // this.setState({
        //         numero:numero,
        //         multiplicador:auxMult,
        //         resultado:auxResult
        //     })

            let aux=[];
            let numero=parseInt(this.selectNumero.current.value);
            for(var i=0;i<=10;i++){
                var operacion= numero +"*"+i;
                var resultado=numero*i;
                aux.push(<tr>
                    <td>{operacion}</td>
                    <td>{resultado}</td>
                </tr>)
            }
             
                
            this.setState({
                tabla:aux
            })

    }

    
    state={
        
        tabla:[]
    }
    

    generarRandom=()=>{
        for(var i=1;i<=5;i++){
            var random=parseInt(Math.random()*100)+1;
            this.numale.push(random);
        }
        
    }
    
    numale=[]

  render() {
    return (
      <div>
        <h1>Tabla multiplicar</h1>
        {this.generarRandom()}
        <form onSubmit={this.generarTabla}>
            <label>Numero</label>
            <select ref={this.selectNumero}>
                {
                    this.numale.map((ale,index)=>{
                        return(<option key={index}>{ale}</option>)
                    })
                }
            </select>
            <button>Multiplicar</button>
        </form>
        <table border={1}>
            <thead>
                <tr>
                    <th>Numero</th>
                    <th>Resultado</th>
                </tr>
            </thead>
            <tbody>
                    {
                        this.state.tabla.map((result,index)=>{
                        return(
                            result
                        )
                        })
                    }
                
            </tbody>
        </table>
      </div>
    )
  }
}
