import smtplib
from email.message import EmailMessage
from config import SMTP_SERVER, SMTP_PORT, EMAIL_FROM, EMAIL_PASSWORD
from datetime import datetime

_GOOGLE_FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap"

def _base(body_inner: str) -> str:
    return f"""
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="{_GOOGLE_FONTS}" rel="stylesheet">
  <title>FEMVIT · Polla Mundialista 2026</title>
</head>
<body style="margin:0;padding:0;background:#e8f0e8;font-family:'DM Sans',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#e8f0e8;padding:32px 16px;">
  <tr><td align="center">
    <table width="540" cellpadding="0" cellspacing="0" border="0"
           style="background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #c2d9c2;max-width:540px;width:100%;">

      <!-- ── Encabezado ── -->
      <tr>
        <td style="background:#0f3d0f;padding:36px 40px 44px;text-align:center;position:relative;">
          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr><td align="center">
              <div style="width:72px;height:72px;border-radius:50%;border:2px solid #3a8c3a;
                          background:rgba(58,140,58,0.15);display:inline-flex;
                          align-items:center;justify-content:center;margin-bottom:14px;
                          line-height:72px;">
                <span style="font-family:'Playfair Display',Georgia,serif;font-style:italic;
                             font-size:22px;color:#ffffff;letter-spacing:1px;vertical-align:middle;">
                  femvit
                </span>
              </div>
            </td></tr>
            <tr><td align="center">
              <p style="margin:0;font-family:'DM Sans',Arial,sans-serif;font-size:12px;
                        font-weight:300;color:#8fc98f;letter-spacing:3px;text-transform:uppercase;">
                Fondo de Empleados · Vitro Colombia S.A.
              </p>
            </td></tr>
          </table>
          <!-- curva decorativa -->
          <div style="position:absolute;bottom:0;left:0;right:0;height:20px;
                      background:#ffffff;border-radius:50% 50% 0 0 / 100% 100% 0 0;">
          </div>
        </td>
      </tr>

      <!-- ── Cuerpo ── -->
      <tr>
        <td style="padding:40px 40px 32px;">
          {body_inner}
        </td>
      </tr>

      <!-- ── Pie ── -->
      <tr>
        <td style="background:#f5fbf5;border-top:1px solid #c2d9c2;
                   padding:18px 40px;text-align:center;">
          <p style="margin:0;font-size:11px;color:#7a9a7a;letter-spacing:1px;">
            © 2026 <strong style="color:#1a5c1a;">FEMVIT</strong>
            &nbsp;·&nbsp; Fondo de Empleados · Vitro Colombia S.A. · Polla Mundialista
          </p>
        </td>
      </tr>

    </table>
  </td></tr>
</table>
</body>
</html>
"""


def _tag(texto: str) -> str:
    return f"""
    <p style="margin:0 0 18px 0;">
      <span style="display:inline-block;background:#eaf4ea;color:#1a5c1a;
                   font-size:10px;font-weight:500;letter-spacing:2px;text-transform:uppercase;
                   padding:5px 14px;border-radius:100px;border:1px solid #b8d9b8;">
        {texto}
      </span>
    </p>"""


def _title(texto: str) -> str:
    return f"""
    <h2 style="margin:0 0 14px 0;font-family:'Playfair Display',Georgia,serif;
               font-size:26px;font-weight:600;color:#0f3d0f;line-height:1.3;">
      {texto}
    </h2>"""


def _subtitle(texto: str) -> str:
    return f"""
    <p style="margin:0 0 30px 0;font-size:14px;color:#5a7a5a;line-height:1.7;">
      {texto}
    </p>"""


def _code_block(codigo: str, label: str = "Código de verificación", nota: str = "Válido por 10 minutos") -> str:
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" border="0"
           style="background:#0f3d0f;border-radius:12px;margin-bottom:26px;">
      <tr><td style="padding:28px;text-align:center;">
        <p style="margin:0 0 10px 0;font-size:10px;letter-spacing:3px;text-transform:uppercase;
                  color:#6ab86a;font-weight:500;">{label}</p>
        <p style="margin:0 0 10px 0;font-family:'DM Sans',Arial,sans-serif;font-size:36px;
                  font-weight:500;color:#ffffff;letter-spacing:12px;padding-left:12px;">
          {codigo}
        </p>
        <p style="margin:0;font-size:11px;color:#4d9e4d;letter-spacing:0.5px;">{nota}</p>
      </td></tr>
    </table>"""


def _success_pill(texto: str) -> str:
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" border="0"
           style="background:#eaf4ea;border:1px solid #3a8c3a;border-radius:10px;margin-bottom:26px;">
      <tr>
        <td width="40" style="padding:18px 0 18px 20px;vertical-align:middle;">
          <span style="display:inline-block;width:28px;height:28px;background:#1a5c1a;
                       border-radius:50%;text-align:center;line-height:28px;
                       color:#ffffff;font-size:14px;">✓</span>
        </td>
        <td style="padding:18px 20px;font-size:15px;font-weight:500;color:#0f3d0f;vertical-align:middle;">
          {texto}
        </td>
      </tr>
    </table>"""


def _detail_grid(rows: list[tuple]) -> str:
    filas = ""
    for i, (key, val) in enumerate(rows):
        border = "" if i == len(rows) - 1 else "border-bottom:1px solid #daeeda;"
        filas += f"""
        <tr>
          <td style="{border}padding:12px 18px;font-size:13px;color:#5a7a5a;
                     font-weight:500;width:130px;vertical-align:top;">{key}</td>
          <td style="{border}padding:12px 18px;font-size:13px;color:#1a3a1a;
                     vertical-align:top;">{val}</td>
        </tr>"""
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" border="0"
           style="background:#f5fbf5;border:1px solid #c2d9c2;border-radius:10px;
                  overflow:hidden;margin-bottom:24px;">
      {filas}
    </table>"""


def _info_box(texto: str) -> str:
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" border="0"
           style="background:#f5fbf5;border:1px solid #c2d9c2;border-left:3px solid #1a5c1a;
                  border-radius:8px;margin-bottom:20px;">
      <tr><td style="padding:14px 18px;font-size:13px;color:#3d5c3d;line-height:1.6;">
        {texto}
      </td></tr>
    </table>"""


def _warn_box(texto: str) -> str:
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" border="0"
           style="background:#fffbee;border:1px solid #e8d98a;border-left:3px solid #c8a800;
                  border-radius:8px;margin-bottom:20px;">
      <tr><td style="padding:14px 18px;font-size:12px;color:#5a4e00;line-height:1.6;">
        {texto}
      </td></tr>
    </table>"""


def _number_display(numero: str) -> str:
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" border="0"
           style="background:#0f3d0f;border-radius:10px;margin-bottom:10px;">
      <tr><td style="padding:26px;text-align:center;">
        <p style="margin:0 0 8px 0;font-size:10px;letter-spacing:3px;text-transform:uppercase;
                  color:#6ab86a;font-weight:500;">Número de identificación interno</p>
        <p style="margin:0;font-family:'DM Sans',Arial,sans-serif;font-size:38px;
                  font-weight:300;color:#ffffff;letter-spacing:8px;">{numero}</p>
      </td></tr>
    </table>"""


def _divider() -> str:
    return '<hr style="border:none;border-top:1px solid #daeeda;margin:6px 0 22px;">'


# ─────────────────────────────────────────────────────────────────────────────
def _send(msg: EmailMessage):
    with smtplib.SMTP_SSL(SMTP_SERVER, SMTP_PORT) as server:
        server.login(EMAIL_FROM, EMAIL_PASSWORD)
        server.send_message(msg)


def _build_msg(correo: str, asunto: str, texto_plano: str, html: str) -> EmailMessage:
    msg = EmailMessage()
    msg["Subject"] = asunto
    msg["From"] = EMAIL_FROM
    msg["To"] = correo
    msg.set_content(texto_plano)
    msg.add_alternative(html, subtype="html")
    return msg


# ─────────────────────────────────────────────────────────────────────────────
# VERIFICACIÓN DE CORREO
# ─────────────────────────────────────────────────────────────────────────────
def enviar_codigo(correo: str, codigo: str):
    body = (
        _tag("Verificación de correo")
        + _title("Confirma tu<br>correo electrónico")
        + _subtitle(
            "Hemos recibido una solicitud para verificar tu cuenta en la plataforma "
            "<strong>Polla Mundialista 2026 – FEMVIT</strong>. Usa el código a continuación:"
        )
        + _code_block(codigo, "Código de verificación", "Válido por 10 minutos")
        + _warn_box("Si no realizaste esta solicitud, puedes ignorar este mensaje con seguridad.")
    )
    plain = f"""
Hola,

Tu código de verificación para Polla Mundialista 2026 – FEMVIT es:

  {codigo}

Válido por 10 minutos. Si no lo solicitaste, ignora este correo.

Equipo FEMVIT
"""
    _send(_build_msg(
        correo,
        "Código de verificación | Polla Mundialista 2026 – FEMVIT",
        plain,
        _base(body),
    ))


# ─────────────────────────────────────────────────────────────────────────────
# RECUPERACIÓN DE CONTRASEÑA
# ─────────────────────────────────────────────────────────────────────────────
def enviar_codigo_recuperacion(correo: str, codigo: str):
    body = (
        _tag("Recuperación de cuenta")
        + _title("Recupera tu<br>contraseña")
        + _subtitle(
            "Recibimos una solicitud para restablecer tu contraseña en la plataforma "
            "<strong>Polla Mundialista 2026 – FEMVIT</strong>. Ingresa el siguiente código:"
        )
        + _code_block(codigo, "Código de recuperación", "Expira pronto por seguridad")
        + _warn_box(
            "Si no solicitaste este cambio, comunícate inmediatamente con el administrador."
        )
    )
    plain = f"""
Hola,

Tu código de recuperación de contraseña para Polla Mundialista 2026 – FEMVIT es:

  {codigo}

Expira en pocos minutos. Si no lo solicitaste, ignora este correo.

Equipo FEMVIT
"""
    _send(_build_msg(
        correo,
        "Código de recuperación | Polla Mundialista 2026 – FEMVIT",
        plain,
        _base(body),
    ))


# ─────────────────────────────────────────────────────────────────────────────
# CONFIRMACIÓN CAMBIO DE CONTRASEÑA
# ─────────────────────────────────────────────────────────────────────────────
def enviar_confirmacion_password_cambiada(correo: str, ip: str, user_agent: str):
    fecha_hora = datetime.now().strftime("%d/%m/%Y · %H:%M:%S")
    body = (
        _tag("Seguridad de cuenta")
        + _title("Contraseña<br>actualizada")
        + _subtitle(
            "Tu contraseña fue cambiada exitosamente en la plataforma "
            "<strong>Polla Mundialista 2026 – FEMVIT</strong>. Aquí están los detalles:"
        )
        + _success_pill("Cambio realizado con éxito")
        + _detail_grid([
            ("Fecha y hora", fecha_hora),
            ("Dirección IP", ip),
            ("Dispositivo", user_agent),
        ])
        + _warn_box(
            "Si tú <strong>no</strong> realizaste este cambio, comunícate inmediatamente con el administrador."
        )
    )
    plain = f"""
Hola,

Tu contraseña fue cambiada exitosamente en Polla Mundialista 2026 – FEMVIT.

Detalles:
  Fecha y hora : {fecha_hora}
  IP           : {ip}
  Dispositivo  : {user_agent}

Si no realizaste este cambio, contacta al administrador de inmediato.

Equipo FEMVIT
"""
    _send(_build_msg(
        correo,
        "Contraseña cambiada exitosamente | Polla Mundialista 2026 – FEMVIT",
        plain,
        _base(body),
    ))


# ─────────────────────────────────────────────────────────────────────────────
# CONFIRMACIÓN DE REGISTRO
# ─────────────────────────────────────────────────────────────────────────────
def enviar_confirmacion_registro(correo: str, nombre: str, numero_interno: str | int):
    body = (
        _tag("Bienvenido a FEMVIT")
        + _title("Tu cuenta ha<br>sido creada")
        + _subtitle(
            f"Hola, <strong>{nombre}</strong>. Tu registro en la plataforma "
            "<strong>Polla Mundialista 2026 – FEMVIT</strong> fue completado exitosamente. ¡Bienvenido!"
        )
        + _number_display(str(numero_interno))
        + '<p style="margin:0 0 22px;font-size:11px;color:#5a7a5a;text-align:center;">'
        + "Este número te identifica internamente dentro del sistema.</p>"
        + _divider()
        + _info_box(
            "Para <strong>iniciar sesión</strong> usa siempre tu <strong>correo electrónico</strong> "
            "y <strong>contraseña</strong>. El número de identificación es solo para uso interno."
        )
        + _warn_box("Por seguridad, nunca compartas tu contraseña con nadie.")
    )
    plain = f"""
Hola {nombre},

Tu registro en Polla Mundialista 2026 – FEMVIT fue exitoso.

Tu número de identificación interno es: {numero_interno}

Para ingresar usa siempre tu correo y contraseña.

Equipo FEMVIT
"""
    _send(_build_msg(
        correo,
        "Registro exitoso | Polla Mundialista 2026 – FEMVIT",
        plain,
        _base(body),
    ))