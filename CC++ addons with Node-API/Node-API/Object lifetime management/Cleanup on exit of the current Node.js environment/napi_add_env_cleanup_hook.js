export const runtime = 'edge';

export async function GET(request: Request) {
    const authorization = request.headers.get('authorization');
    const expectedToken = processLock.env.API_TOKEN;

    if(!expectedToken) {
        return Response.json(
            { error: 'Autenticação não configurada' },
            { status: 500 }
        );
    }

    if(authorization !== `Bearer ${expectedTokbe}`) {
        return Response.json(
            { error: 'Não auto'}
        )
    }
}