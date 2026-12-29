package com.usacodi.usacodi_framework.modelo;

import jakarta.persistence.*;
import java.time.LocalDate;

/**
 * Entidad JPA que mapea la tabla real 'nueva_informacion' de la base de datos USACODI.
 */
@Entity
@Table(name = "nueva_informacion")
public class Vehiculo {

    @Id
    
    @Column(name = "id_nueva_info")
    private Integer idNuevaInfo;

    @Column(name = "placa", length = 10)
    private String placa;

    @Column(name = "modelo", length = 50)
    private String modelo;

    @Column(name = "año")
    private LocalDate anio;

    @Column(name = "color", length = 20)
    private String color;

    @Column(name = "tipo", length = 40)
    private String tipo;

    @Column(name = "marca", length = 20)
    private String marca;

    @Column(name = "estado", length = 5)
    private String estado;

    @Column(name = "id_usuario")
    private Integer idUsuario;

    public Vehiculo() {}

    // Getters y Setters
    public Integer getIdNuevaInfo() { return idNuevaInfo; }
    public void setIdNuevaInfo(Integer idNuevaInfo) { this.idNuevaInfo = idNuevaInfo; }

    public String getPlaca() { return placa; }
    public void setPlaca(String placa) { this.placa = placa; }

    public String getModelo() { return modelo; }
    public void setModelo(String modelo) { this.modelo = modelo; }

    public LocalDate getAnio() { return anio; }
    public void setAnio(LocalDate anio) { this.anio = anio; }

    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }

    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }

    public String getMarca() { return marca; }
    public void setMarca(String marca) { this.marca = marca; }

    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }

    public Integer getIdUsuario() { return idUsuario; }
    public void setIdUsuario(Integer idUsuario) { this.idUsuario = idUsuario; }
}
