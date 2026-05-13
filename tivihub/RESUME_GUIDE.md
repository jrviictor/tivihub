# Cómo retomar el proyecto en una nueva sesión

Cuando inicies una nueva sesión con el agente, pega este mensaje adaptado:

---

**Prompt para nueva sesión:**

```
Continuamos con el proyecto TiviHub. Lee el archivo PLAN.md en C:\Users\Victor\Documents\Proyectos\tivihub\PLAN.md para saber en qué fase/paso nos quedamos. También lee CLAUDE.md y el archivo del paso actual si existe. Continúa con el siguiente paso pendiente.

RESUMEN DE CONTEXTO:
- Next.js 16 + Supabase + Tailwind CSS 4 + TypeScript
- Login/Register funcional con botón demo
- Dashboard con sidebar colapsable + topbar + métricas mock
- Panel de entrenamiento IA completo (precios multi-moneda, FAQ, tutoriales wizard)
- 24 migraciones SQL listas
- MockAdapter funcional para desarrollo sin API real
- Último tema trabajado: [poner aquí lo último que hablamos]

Si ves pasos marcados como "🔄 En Progreso" en PLAN.md, empieza por esos. Si no, sigue el orden del plan.
```

---

**Instrucciones después de pegar el prompt:**
1. El agente leerá PLAN.md y sabrá dónde estamos
2. Puedes pedirle que continúe con el siguiente paso pendiente
3. Cuando complete un paso, que actualice PLAN.md cambiando `⏳ Pendiente` a `✅ Realizado`
