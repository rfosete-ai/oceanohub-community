# Segurança

A edição 0.2 é experimental e pressupõe um único operador confiável. Não exponha a porta 3420. O histórico e as métricas são legíveis localmente. A chave é exigida nas alterações. Acesse por SSH e mantenha a chave fora das pastas públicas. Se precisar trocá-la, pare o serviço, mova admin.key para um local privado, execute o comando key com o mesmo usuário e OCEANO_HOME e reinicie o serviço. Nunca publique toda a pasta de trabalho.

Relate falhas em privado pelo recurso Report a vulnerability na aba Security do repositório, quando habilitado. Se estiver indisponível, solicite um canal privado sem divulgar a falha. Inclua versão, sistema e reprodução mínima com dados fictícios.
