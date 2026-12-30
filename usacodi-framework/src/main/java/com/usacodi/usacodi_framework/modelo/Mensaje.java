package com.usacodi.usacodi_framework.modelo;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "mensajes")
public class Mensaje {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_mensajes")
    private Integer idMensajes;

    @Column(name = "contenido", nullable = false, length = 1000)
    private String contenido;

    @Column(name = "fecha_envio", nullable = false)
    private LocalDate fechaEnvio;

    @Column(name = "id_usuario")
    private Integer idUsuario;

    @Column(name = "destinatario")
    private Integer destinatario;

    public Mensaje() {}

    // Getters y Setters
    public Integer getIdMensajes() { return idMensajes; }
    public void setIdMensajes(Integer idMensajes) { this.idMensajes = idMensajes; }

    public String getContenido() { return contenido; }
    public void setContenido(String contenido) { this.contenido = contenido; }

    public LocalDate getFechaEnvio() { return fechaEnvio; }
    public void setFechaEnvio(LocalDate fechaEnvio) { this.fechaEnvio = fechaEnvio; }

    public Integer getIdUsuario() { return idUsuario; }
    public void setIdUsuario(Integer idUsuario) { this.idUsuario = idUsuario; }

    public Integer getDestinatario() { return destinatario; }
    public void setDestinatario(Integer destinatario) { this.destinatario = destinatario; }
}
