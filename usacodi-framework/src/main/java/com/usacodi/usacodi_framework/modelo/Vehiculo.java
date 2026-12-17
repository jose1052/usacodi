package com.usacodi.usacodi_framework.modelo;

import jakarta.persistence.*;
// Entidad JPA que representa los vehículos registrados en USACODI.
@Entity
@Table(name = "vehiculo")


public class Vehiculo {

@Id
@GeneratedValue(strategy=GenerationType.IDENTITY)

@Column(name = "id_vehiculo")
private Integer idVehiculo;

@Column(name = "marcar", nullable = false, length = 50)
private String marca;

@Column(name = "modelo", nullable = false, length = 50)
private String modelo;

@Column(name = "anio", nullable= false)
private Integer anio;

@Column(name = "tipo", length = 50)
private String tipo;

@Column(name = "placa", nullable = false, length = 50)
private String placa;

public  Vehiculo() {}

// get y set

public Integer getIdVehiculo(){return idVehiculo;}
public  void setIdVehiculo(Integer idVehiculo){this.idVehiculo = idVehiculo;}

public String getMarca(){return marca;}
public void setMarca(String marca){this.marca = marca;}

public String getModelo(){return modelo;}
public void setModelo(String modelo){this.modelo=modelo;}

public Integer getAnio(){return anio;}
public void setAnio(Integer anio){this.anio = anio;}

public  String getTipo(){return tipo;}
public void setTipo(String tipo){this.tipo =tipo;}

public String getPlaca(){return placa;}
public void setPlaca(String placa){this.placa=placa;}
    
}
