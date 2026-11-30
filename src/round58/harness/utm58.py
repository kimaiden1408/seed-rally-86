# Round 58: ETRS89 / UTM zone 32N (EPSG:25832) both ways (Krueger series, GRS80), for the Rhineland-Palatinate survey's tiles
import math
A = 6378137.0; F = 1 / 298.257222101; K0 = 0.9996; E0 = 500000.0; LON0 = 9.0
n = F / (2 - F); AA = A / (1 + n) * (1 + n**2 / 4 + n**4 / 64)
al = [n / 2 - 2 * n**2 / 3 + 5 * n**3 / 16, 13 * n**2 / 48 - 3 * n**3 / 5, 61 * n**3 / 240]
be = [n / 2 - 2 * n**2 / 3 + 37 * n**3 / 96, n**2 / 48 + n**3 / 15, 17 * n**3 / 480]
de = [2 * n - 2 * n**2 / 3 - 2 * n**3, 7 * n**2 / 3 - 8 * n**3 / 5, 56 * n**3 / 15]
def fwd(lat, lon):
    p = math.radians(lat); l = math.radians(lon - LON0); e = 2 * math.sqrt(n) / (1 + n)
    t = math.sinh(math.atanh(math.sin(p)) - e * math.atanh(e * math.sin(p)))
    xi = math.atan2(t, math.cos(l)); eta = math.atanh(math.sin(l) / math.sqrt(1 + t * t))
    E = E0 + K0 * AA * (eta + sum(al[j] * math.cos(2 * (j + 1) * xi) * math.sinh(2 * (j + 1) * eta) for j in range(3)))
    N = K0 * AA * (xi + sum(al[j] * math.sin(2 * (j + 1) * xi) * math.cosh(2 * (j + 1) * eta) for j in range(3)))
    return E, N
def inv(E, N):
    xi = N / (K0 * AA); eta = (E - E0) / (K0 * AA)
    xi2 = xi - sum(be[j] * math.sin(2 * (j + 1) * xi) * math.cosh(2 * (j + 1) * eta) for j in range(3))
    eta2 = eta - sum(be[j] * math.cos(2 * (j + 1) * xi) * math.sinh(2 * (j + 1) * eta) for j in range(3))
    chi = math.asin(math.sin(xi2) / math.cosh(eta2))
    lat = chi + sum(de[j] * math.sin(2 * (j + 1) * chi) for j in range(3))
    lon = math.radians(LON0) + math.atan2(math.sinh(eta2), math.cos(xi2))
    return math.degrees(lat), math.degrees(lon)
if __name__ == '__main__':
    E, N = fwd(50.3384, 6.95); print(E, N, inv(E, N))
