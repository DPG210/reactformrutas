import React, { Component } from 'react'

export default class TablaMultiplicar2 extends Component {

    selectNumero=React.createRef();

    generarTabla=(event)=>{
        event.preventDefault();

        let numero=parseInt(this.selectNumero.current.value);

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

    }

    state={
        numero:[],
        multiplicador:[],
        resultado:[],
        
    }

    

    generarOptions=()=>{
       

        var aleatorio="";

        var auxAle=[];



        for(var i=0;i<=4;i++){
            aleatorio=Math.floor(Math.random()*100+1);
            auxAle.push(aleatorio);
            
        }
        
        this.setState({
            numero:auxAle
        })

        
        {
            this.state.numero.map((aleatorio,index)=>{
                return(
                    <option key={index} value={aleatorio}>{aleatorio}</option>
                    )
            })
        }
        
        
    }

  render() {
    return (
      <div>
        <h1>Tabla multiplicar</h1>
        <form onSubmit={this.generarTabla}>
            <label>Numero</label>
            <select></select>
            {
                this.generarOptions()
            }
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
